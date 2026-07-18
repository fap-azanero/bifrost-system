@echo off
set PGPASSWORD=FredGamer03
set PGUSER=postgres
set DBNAME=bifrost_db
set BACKUP_DIR=C:\Backups\Bifrost
set DATE_STAMP=%DATE:/=-%_%TIME::=-%
set DATE_STAMP=%DATE_STAMP: =0%
set FILENAME=%BACKUP_DIR%\bifrost_db_backup_%DATE_STAMP%.sql

echo ==============================================
echo Iniciando Backup de Base de Datos PostgreSQL
echo ==============================================

if not exist "%BACKUP_DIR%" (
    echo Creando directorio de respaldos...
    mkdir "%BACKUP_DIR%"
)

echo Realizando dump de la base de datos %DBNAME%...
"C:\Program Files\PostgreSQL\18\bin\pg_dump.exe" -U %PGUSER% -d %DBNAME% -F c -b -v -f "%FILENAME%"

if %ERRORLEVEL% equ 0 (
    echo.
    echo [EXITO] Backup completado exitosamente: %FILENAME%
) else (
    echo.
    echo [ERROR] Hubo un problema al realizar el backup.
)

echo ==============================================
pause
