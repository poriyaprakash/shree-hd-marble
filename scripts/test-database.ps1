param([string]$PgBin = 'D:\PostgreSQL\19\bin')
$ErrorActionPreference = 'Stop'
& "$PSScriptRoot\database.ps1" env -PgBin $PgBin
$root = Join-Path (Split-Path $PSScriptRoot -Parent) '.local'
$previous = $env:PGPASSWORD
try {
    $env:PGPASSWORD = [IO.File]::ReadAllText((Join-Path $root 'cluster-password'))
    $options = @('-X','-w','-v','ON_ERROR_STOP=1','-h','127.0.0.1','-p',$env:DB_PORT,'-U','cluster_admin')
    $psql = Join-Path $PgBin 'psql.exe'
    $exists = & $psql @options -d postgres -Atc "select count(*) from pg_database where datname='shree_hd_marble_test'"
    if ($LASTEXITCODE) { throw 'Could not access project cluster.' }
    if ($exists -eq '0') {
        & $psql @options -d postgres -c 'CREATE DATABASE shree_hd_marble_test OWNER marble_owner'
        if ($LASTEXITCODE) { throw 'Could not create test database.' }
        & $psql @options -d shree_hd_marble_test -c 'REVOKE ALL ON DATABASE shree_hd_marble_test FROM PUBLIC; GRANT CONNECT ON DATABASE shree_hd_marble_test TO marble_app; REVOKE ALL ON SCHEMA public FROM PUBLIC; GRANT USAGE ON SCHEMA public TO marble_app;'
        if ($LASTEXITCODE) { throw 'Could not grant test access.' }
    }
} finally { $env:PGPASSWORD = $previous }
$env:SHOWROOM_MAIL_DIR = Join-Path $root 'test-mail'
$env:SHOWROOM_TEST_DB = 'enabled'
