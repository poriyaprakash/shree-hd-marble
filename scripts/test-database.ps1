param([string]$PgBin = 'D:\PostgreSQL\19\bin')
$ErrorActionPreference = 'Stop'
& "$PSScriptRoot\database.ps1" env -PgBin $PgBin
$previous = $env:PGPASSWORD
try {
    $env:PGPASSWORD = $env:MIGRATION_PASSWORD
    $name = & "$PgBin\psql.exe" -X -w -h 127.0.0.1 -p $env:DB_PORT -U marble_owner -d shree_hd_marble_test -Atc 'SELECT current_database()'
    if ($LASTEXITCODE -or $name -ne 'shree_hd_marble_test') {throw 'Dedicated project test database unavailable.'}
} finally { $env:PGPASSWORD = $previous }
$env:SHOWROOM_MAIL_DIR = Join-Path (Split-Path $PSScriptRoot -Parent) '.local\test-mail'
$env:SHOWROOM_TEST_DB = 'enabled'
