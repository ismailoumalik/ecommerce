@echo off
REM Script de démarrage rapide pour ECOM Professional

echo.
echo ╔════════════════════════════════════════════════╗
echo ║                                                ║
echo ║      ECOM PROFESSIONAL - Quick Start          ║
echo ║                                                ║
echo ╚════════════════════════════════════════════════╝
echo.

REM Vérifier Node.js
where node >nul 2>nul
if errorlevel 1 (
    echo ✗ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo ✓ Node.js detected

REM Vérifier les dépendances
if not exist "node_modules" (
    echo.
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo ✗ Failed to install dependencies
        pause
        exit /b 1
    )
    echo ✓ Dependencies installed
)

REM Vérifier .env
if not exist ".env" (
    echo.
    echo Creating .env file...
    copy .env.example .env
    echo ✓ .env file created
    echo.
    echo Please configure your database settings in .env file
)

REM Démarrer le serveur
echo.
echo ╔════════════════════════════════════════════════╗
echo ║   Starting ECOM Professional Development       ║
echo ║                                                ║
echo ║   Server: http://localhost:3000               ║
echo ║   Admin:  http://localhost:3000/admin         ║
echo ║                                                ║
echo ║   Press Ctrl+C to stop the server             ║
echo ║                                                ║
echo ╚════════════════════════════════════════════════╝
echo.

call npm run dev
pause
