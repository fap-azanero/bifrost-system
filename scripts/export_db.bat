@echo off
echo ==============================================
echo Exportando base de datos 'bifrost_db'...
echo ==============================================

set PGPASSWORD=FredGamer03
"C:\Program Files\PostgreSQL\18\bin\pg_dump.exe" -U postgres -h localhost -p 5432 -d bifrost_db -F p --clean --create --inserts -f "..\database_backup.sql"

if %errorlevel% neq 0 (
    echo Hubo un error al exportar la base de datos.
) else (
    echo Exportacion completada exitosamente! El archivo se guardo como 'database_backup.sql' en la carpeta raiz del proyecto.
)
pause
