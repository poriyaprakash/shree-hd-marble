param([string]$PgBin = 'D:\PostgreSQL\19\bin')
$ErrorActionPreference = 'Stop'
& "$PSScriptRoot\database.ps1" env -PgBin $PgBin
$previous = $env:PGPASSWORD
try {
    $env:PGPASSWORD = $env:MIGRATION_PASSWORD
    & "$PgBin\psql.exe" -X -w -1 -v ON_ERROR_STOP=1 -h 127.0.0.1 -p $env:DB_PORT -U marble_owner -d shree_hd_marble -f "$PSScriptRoot\development-data.sql"
    if ($LASTEXITCODE) {throw 'Sample catalogue insertion failed.'}
} finally { $env:PGPASSWORD = $previous }
