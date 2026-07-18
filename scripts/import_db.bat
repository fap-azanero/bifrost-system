@echo off
echo ==============================================
echo Importando y restaurando base de datos 'bifrost_db'...
echo ADVERTENCIA: Esto sobreescribira los datos actuales.
echo ==============================================

set PGPASSWORD=FredGamer03
"C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -h localhost -p 5432 -d postgres -f "..\database_backup.sql"

if %errorlevel% neq 0 (
    echo Hubo un error al restaurar la base de datos.
) else (
    echo Restauracion completada exitosamente!
)
pause
