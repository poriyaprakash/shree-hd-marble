param(
    [ValidateSet('status','env')] [string]$Action = 'status',
    [string]$PgBin = 'D:\PostgreSQL\19\bin'
)
$ErrorActionPreference = 'Stop'
$root = Join-Path (Split-Path $PSScriptRoot -Parent) '.local'
$settings = Join-Path $root 'database.json'
if ($Action -eq 'status') {
    & "$PgBin\pg_isready.exe" -h 127.0.0.1 -p 5432 -U marble_app -d shree_hd_marble
    if ($LASTEXITCODE) {throw 'Check the installed PostgreSQL service on port 5432.'}
    return
}
if (!(Test-Path $settings)) {throw 'Run prepare-postgres.ps1 for a fresh setup or restore your project configuration.'}
$config = Get-Content -Raw -LiteralPath $settings | ConvertFrom-Json
if ($config.port -ne 5432) {throw 'Complete the database migration before loading this configuration.'}
$env:MFA_KEY = [IO.File]::ReadAllText((Join-Path $root 'mfa-key'))
$env:DB_PORT = '5432'
$env:DB_PASSWORD = $config.runtime
$env:MIGRATION_PASSWORD = $config.owner
$env:SHOWROOM_MAIL_DIR = Join-Path $root 'mail'
$env:SPRING_PROFILES_ACTIVE = 'local'
