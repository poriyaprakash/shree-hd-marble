param([string]$PgBin = 'D:\PostgreSQL\19\bin', [switch]$FromEnvFile)
$ErrorActionPreference = 'Stop'
$root = Join-Path (Split-Path $PSScriptRoot -Parent) '.local'
$settings = Join-Path $root 'database.json'
$psql = Join-Path $PgBin 'psql.exe'
if (!(Test-Path $psql)) {throw 'PostgreSQL client not found.'}
if (!(Test-Path $settings)) {
    [void][IO.Directory]::CreateDirectory($root)
    $identity = [Security.Principal.WindowsIdentity]::GetCurrent().Name
    icacls.exe $root /inheritance:r /grant:r "$($identity):(OI)(CI)F" | Out-Null
    if ($LASTEXITCODE) {throw 'Cannot secure configuration folder.'}
    function New-ProjectSecret {
        $bytes=New-Object byte[] 32
        $generator=[Security.Cryptography.RandomNumberGenerator]::Create()
        try {$generator.GetBytes($bytes)} finally {$generator.Dispose()}
        return [Convert]::ToBase64String($bytes)
    }
    if (Test-Path (Join-Path $root 'mfa-key')) {throw 'Existing project credentials incomplete. Restore database.json.'}
    [IO.File]::WriteAllText((Join-Path $root 'mfa-key'),(New-ProjectSecret))
    @{owner=New-ProjectSecret;runtime=New-ProjectSecret;port=5432} | ConvertTo-Json | Set-Content -LiteralPath $settings -Encoding ASCII
}
$config = Get-Content $settings -Raw | ConvertFrom-Json
foreach ($value in @($config.owner,$config.runtime)) {
    if ($value -cnotmatch '^[A-Za-z0-9+/]{43}=$'){throw 'Invalid project credential format.'}
}
Write-Host 'Prepare two empty project databases on 127.0.0.1 port 5432. Existing databases and roles will not be overwritten.'
$previous = $env:PGPASSWORD
if ($FromEnvFile) {
    $file = Join-Path (Split-Path $PSScriptRoot -Parent) '.env'
    $line = @([IO.File]::ReadAllLines($file) | Where-Object {$_ -match '^\s*POSTGRES_ADMIN_PASSWORD\s*='})
    if ($line.Count -ne 1) {throw 'Expected one POSTGRES_ADMIN_PASSWORD entry.'}
    $value = ($line[0] -split '=',2)[1].Trim()
    if ($value -match '^([''"])(.*)\1$') {$value = $Matches[2]}
    if (!$value) {throw 'Administrator password is empty.'}
    $admin = ConvertTo-SecureString -String $value -AsPlainText -Force
    $line = $value = $Matches = $null
} else {
    $admin = Read-Host 'Enter the existing postgres user password for port 5432 (hidden)' -AsSecureString
}
try {
    $env:PGPASSWORD = [Net.NetworkCredential]::new('', $admin).Password
    $options = @('-X','-w','-v','ON_ERROR_STOP=1','-h','127.0.0.1','-p','5432','-U','postgres')
    $ok = & $psql @options -d postgres -Atc "select current_setting('server_version_num')::int between 190000 and 199999 and inet_server_port()=5432 and not exists (select 1 from pg_roles where rolname in ('marble_owner','marble_app')) and not exists (select 1 from pg_database where datname in ('shree_hd_marble','shree_hd_marble_test'))"
    if ($LASTEXITCODE) {throw 'Connection failed. Verify the postgres password and port.'}
    if ($ok -ne 't') {throw 'Target version mismatch or project roles/databases already exist. No changes made.'}
    @"
SET log_statement='none';
SET log_min_error_statement='panic';
SET log_min_duration_statement=-1;
SET password_encryption='scram-sha-256';
BEGIN;
CREATE ROLE marble_owner LOGIN PASSWORD '$($config.owner)';
CREATE ROLE marble_app LOGIN PASSWORD '$($config.runtime)';
COMMIT;
"@ | & $psql @options -d postgres
    if ($LASTEXITCODE) {throw 'Role creation failed.'}
    foreach ($name in 'shree_hd_marble','shree_hd_marble_test') {
        & $psql @options -d postgres -c "CREATE DATABASE $name WITH OWNER marble_owner TEMPLATE template0 ENCODING 'UTF8' LOCALE_PROVIDER libc LC_COLLATE 'C' LC_CTYPE 'C'"
        if ($LASTEXITCODE) {throw "Could not create $name."}
        & $psql @options -d $name -c "REVOKE ALL ON DATABASE $name FROM PUBLIC; GRANT CONNECT ON DATABASE $name TO marble_app; REVOKE ALL ON SCHEMA public FROM PUBLIC; GRANT USAGE ON SCHEMA public TO marble_app;"
        if ($LASTEXITCODE) {throw "Could not configure $name."}
    }
    Write-Host 'Project databases ready on 5432. Administrator password was not saved.' -ForegroundColor Green
} finally {
    $env:PGPASSWORD=$previous
    $admin.Dispose()
}
