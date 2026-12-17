param(
    [ValidateSet('start','stop','status','env')] [string]$Action = 'start',
    [string]$PgBin = 'D:\PostgreSQL\19\bin',
    [ValidateRange(1024,65535)] [int]$Port = 55432
)
$ErrorActionPreference = 'Stop'
$root = Join-Path (Split-Path $PSScriptRoot -Parent) '.local'
$data = Join-Path $root 'pgdata'
$settings = Join-Path $root 'database.json'
$adminFile = Join-Path $root 'cluster-password'
$ctl = Join-Path $PgBin 'pg_ctl.exe'

function New-DatabaseSecret {
    $bytes = New-Object byte[] 32
    $generator = [Security.Cryptography.RandomNumberGenerator]::Create()
    try { $generator.GetBytes($bytes) } finally { $generator.Dispose() }
    return [Convert]::ToBase64String($bytes)
}

if ($Action -eq 'stop') {
    & $ctl -D $data stop -m fast -w
    if ($LASTEXITCODE) { throw 'Could not stop project cluster.' }
    return
}
if ($Action -eq 'status') {
    & $ctl -D $data status
    return
}
if (!(Test-Path $settings)) {
    if ($Action -ne 'start' -or (Test-Path $data) -or (Test-Path $adminFile)) {
        throw 'Missing database configuration. Inspect .local before initializing.'
    }
    [void][IO.Directory]::CreateDirectory($root)
    $identity = [Security.Principal.WindowsIdentity]::GetCurrent().Name
    icacls.exe $root /inheritance:r /grant:r "$($identity):(OI)(CI)F" | Out-Null
    if ($LASTEXITCODE) { throw 'Cannot secure project credentials.' }
    [IO.File]::WriteAllText($adminFile, (New-DatabaseSecret))
    @{owner=New-DatabaseSecret; runtime=New-DatabaseSecret; port=$Port} |
        ConvertTo-Json | Set-Content -LiteralPath $settings -Encoding ASCII
}
$config = Get-Content -Raw -LiteralPath $settings | ConvertFrom-Json
$Port = [int]$config.port
if ($Action -eq 'env') {
    $keyFile = Join-Path $root 'mfa-key'
    if (!(Test-Path $keyFile)) {
        if (!(Test-Path (Join-Path $root 'initialized-key'))) {
            [IO.File]::WriteAllText($keyFile, (New-DatabaseSecret))
            [IO.File]::WriteAllText((Join-Path $root 'initialized-key'), '1')
        } else { throw 'Restore the original MFA key before proceeding.' }
    }
    $env:MFA_KEY = [IO.File]::ReadAllText($keyFile)
    $env:DB_PORT = "$Port"
    $env:DB_PASSWORD = $config.runtime
    $env:MIGRATION_PASSWORD = $config.owner
    $env:SHOWROOM_MAIL_DIR = Join-Path $root 'mail'
    $env:SPRING_PROFILES_ACTIVE = 'local'
    return
}
if (!(Test-Path $data)) {
    & (Join-Path $PgBin 'initdb.exe') -U cluster_admin -D $data --auth=scram-sha-256 --encoding=UTF8 --locale=C "--pwfile=$adminFile"
    if ($LASTEXITCODE) { throw 'Cluster initialization failed.' }
}
& $ctl -D $data status | Out-Null
if ($LASTEXITCODE) {
    if ([Net.NetworkInformation.IPGlobalProperties]::GetIPGlobalProperties().GetActiveTcpListeners().Port -contains $Port) {
        throw 'The configured database port is occupied.'
    }
    & $ctl -D $data -l (Join-Path $root 'database.log') -o "-h 127.0.0.1 -p $Port" -w start
    if ($LASTEXITCODE) { throw 'Could not start the project cluster.' }
}
$ready = Join-Path $data 'showroom.ready'
if (!(Test-Path $ready)) {
    $previous = $env:PGPASSWORD
    try {
        $env:PGPASSWORD = [IO.File]::ReadAllText($adminFile)
        $options = @('-X','-w','-v','ON_ERROR_STOP=1','-h','127.0.0.1','-p',"$Port",'-U','cluster_admin')
        $psql = Join-Path $PgBin 'psql.exe'
        @"
SET log_statement = 'none';
SET log_min_error_statement = 'panic';
CREATE ROLE marble_owner LOGIN PASSWORD '$($config.owner)';
CREATE ROLE marble_app LOGIN PASSWORD '$($config.runtime)';
CREATE DATABASE shree_hd_marble OWNER marble_owner;
REVOKE ALL ON DATABASE shree_hd_marble FROM PUBLIC;
REVOKE CONNECT ON DATABASE postgres, template1 FROM PUBLIC;
GRANT CONNECT ON DATABASE shree_hd_marble TO marble_app;
"@ | & $psql @options -d postgres
        if ($LASTEXITCODE) { throw 'Role or database provisioning failed.' }
        & $psql @options -d shree_hd_marble -c 'REVOKE ALL ON SCHEMA public FROM PUBLIC; GRANT USAGE ON SCHEMA public TO marble_app;'
        if ($LASTEXITCODE) { throw 'Schema grants failed.' }
        [IO.File]::WriteAllText($ready, '1')
    } finally { $env:PGPASSWORD = $previous }
}
Write-Output "Local showroom database ready on 127.0.0.1 port $Port."
