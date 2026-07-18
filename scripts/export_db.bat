@echo off
setlocal
echo ==============================================
echo Exportando base de datos 'bifrost_db'...
echo ==============================================

set PGPASSWORD=FredGamer03

:: Buscar la carpeta de PostgreSQL instalada (16, 17, 18, etc.)
set "PG_BIN="
for /d %%I in ("C:\Program Files\PostgreSQL\*") do (
    if exist "%%I\bin\pg_dump.exe" set "PG_BIN=%%I\bin"
)

if not defined PG_BIN (
    echo ERROR: No se encontro pg_dump.exe en C:\Program Files\PostgreSQL\
    pause
    exit /b 1
)

:: Usar la ruta absoluta al directorio superior para evitar problemas de rutas
set "DIR=%~dp0"
"%PG_BIN%\pg_dump.exe" -U postgres -h localhost -p 5432 -d bifrost_db -F p --clean --create --inserts -f "%DIR%..\database_backup.sql"

if %errorlevel% neq 0 (
    echo Hubo un error al exportar la base de datos.
) else (
    echo Exportacion completada exitosamente! El archivo se guardo como 'database_backup.sql'.
)
pause
