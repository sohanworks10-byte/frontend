@echo off
REM Devyntra Web Application - Complete Setup Script for Windows

cls

echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║   🚀 Devyntra Web Application Setup                      ║
echo ║                                                           ║
echo ║   Converting from Desktop to Web...                      ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed!
    echo    Please install Node.js 16+ from https://nodejs.org
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js found: %NODE_VERSION%
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm is not installed!
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✅ npm found: %NPM_VERSION%
echo.

REM Install dependencies
echo 📦 Installing dependencies...
echo    This may take a few minutes...
echo.
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ❌ Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo ✅ Dependencies installed successfully!
echo.

REM Build CSS
echo 🎨 Building Tailwind CSS...
echo.
call npm run build:css

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ❌ Failed to build CSS!
    pause
    exit /b 1
)

echo.
echo ✅ CSS built successfully!
echo.

echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║   ✅ Setup Complete!                                      ║
echo ║                                                           ║
echo ║   To start the application:                              ║
echo ║   👉 npm start                                            ║
echo ║   or                                                      ║
echo ║   👉 start-web.bat                                        ║
echo ║                                                           ║
echo ║   Then open your browser to:                             ║
echo ║   🌐 http://localhost:3456                                ║
echo ║                                                           ║
echo ║   📚 Documentation:                                       ║
echo ║   - QUICKSTART.md - Quick start guide                    ║
echo ║   - README-WEB.md - Full documentation                   ║
echo ║   - MIGRATION-GUIDE.md - Migration from desktop          ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

REM Ask if user wants to start now
set /p START="Would you like to start the server now? (y/n) "
if /i "%START%"=="y" (
    echo.
    echo 🚀 Starting server...
    echo.
    call npm start
)

pause
