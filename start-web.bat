@echo off
REM Devyntra Web Application Startup Script for Windows

echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║   🚀 Starting Devyntra Web Application                   ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo 📦 Installing dependencies...
    call npm install
    echo.
)

REM Build CSS if needed
if not exist "dist\tailwind.css" (
    echo 🎨 Building CSS...
    call npm run build:css
    echo.
)

REM Start the server
echo 🌐 Starting web server...
echo.
call npm start
