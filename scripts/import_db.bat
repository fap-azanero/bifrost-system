@echo off
setlocal
echo ==============================================
echo Importando y restaurando base de datos 'bifrost_db'...
echo ADVERTENCIA: Esto sobreescribira los datos actuales.
echo ==============================================

set PGPASSWORD=FredGamer03

:: Buscar la carpeta de PostgreSQL instalada (16, 17, 18, etc.)
set "PG_BIN="
for /d %%I in ("C:\Program Files\PostgreSQL\*") do (
    if exist "%%I\bin\psql.exe" set "PG_BIN=%%I\bin"
)

if not defined PG_BIN (
    echo ERROR: No se encontro psql.exe en C:\Program Files\PostgreSQL\
    pause
    exit /b 1
)

:: Usar la ruta absoluta al directorio superior para evitar problemas de rutas
set "DIR=%~dp0"
"%PG_BIN%\psql.exe" -U postgres -h localhost -p 5432 -d postgres -f "%DIR%..\database_backup.sql"

if %errorlevel% neq 0 (
    echo Hubo un error al restaurar la base de datos.
) else (
    echo Restauracion completada exitosamente!
)
pause
