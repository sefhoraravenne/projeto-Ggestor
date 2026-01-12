@echo off
echo 🌱 Executando seed para criar usuário diretor...
echo.

cd /d "%~dp0"
npx ts-node prisma/seed.ts

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ Seed executado com sucesso!
    echo.
    echo 🔐 Credenciais criadas:
    echo    Email: diretor@admin.com
    echo    Senha: 123456
    echo.
) else (
    echo.
    echo ❌ Erro ao executar seed!
    echo.
)

pause




