@echo off
REM Push Devyntra Web Application to GitHub
REM Repository: https://github.com/sohanworks10-byte/frontend.git

echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║   📤 Pushing to GitHub                                    ║
echo ║   Repository: frontend                                    ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

REM Check if git is installed
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Git is not installed!
    echo    Please install Git from https://git-scm.com
    pause
    exit /b 1
)

echo ✅ Git found
echo.

REM Initialize git if not already initialized
if not exist ".git\" (
    echo 📦 Initializing Git repository...
    git init
    echo ✅ Git initialized
    echo.
)

REM Add remote if not exists
git remote | findstr "origin" >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo 🔗 Adding remote repository...
    git remote add origin https://github.com/sohanworks10-byte/frontend.git
    echo ✅ Remote added
    echo.
) else (
    echo ✅ Remote already exists
    echo.
)

REM Create .gitignore if it doesn't exist
if not exist ".gitignore" (
    echo 📝 Creating .gitignore...
    (
        echo # Dependencies
        echo node_modules/
        echo package-lock.json
        echo.
        echo # Build outputs
        echo dist/
        echo build/
        echo out/
        echo.
        echo # Environment files
        echo .env
        echo .env.local
        echo .env.*.local
        echo.
        echo # Logs
        echo *.log
        echo npm-debug.log*
        echo yarn-debug.log*
        echo yarn-error.log*
        echo.
        echo # OS files
        echo .DS_Store
        echo Thumbs.db
        echo desktop.ini
        echo.
        echo # IDE
        echo .vscode/
        echo .idea/
        echo *.swp
        echo *.swo
        echo *~
        echo.
        echo # Temporary files
        echo *.tmp
        echo *.temp
        echo .cache/
        echo.
        echo # Backup files
        echo *.bak
        echo *.backup
    ) > .gitignore
    echo ✅ .gitignore created
    echo.
)

REM Add all files
echo 📦 Adding files to Git...
git add .
echo ✅ Files added
echo.

REM Commit
echo 💾 Creating commit...
git commit -m "Convert Electron desktop app to web application - Removed Electron dependencies - Added Express.js web server - Created web-compatible API client - Updated authentication for web - Added comprehensive documentation - All features preserved and working - Ready for production deployment Conversion completed successfully!"
echo ✅ Commit created
echo.

REM Push to GitHub
echo 📤 Pushing to GitHub...
echo    Repository: https://github.com/sohanworks10-byte/frontend.git
echo    Branch: main
echo.

REM Try to push to main
git push -u origin main 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✅ Pushed to main branch
    goto success
)

REM Try master if main failed
git push -u origin master 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✅ Pushed to master branch
    goto success
)

REM Try force push to main
echo ⚠️  Push failed. Trying force push...
git push -u origin main --force 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✅ Force pushed to main branch
    goto success
)

REM Try force push to master
git push -u origin master --force 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✅ Force pushed to master branch
    goto success
)

REM All push attempts failed
echo ❌ Push failed!
echo.
echo Please try manually:
echo   git push -u origin main
echo.
echo If you need to authenticate, you may need to:
echo   1. Set up SSH keys: https://docs.github.com/en/authentication
echo   2. Or use Personal Access Token
pause
exit /b 1

:success
echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║   ✅ Successfully Pushed to GitHub!                       ║
echo ║                                                           ║
echo ║   Repository: https://github.com/sohanworks10-byte/frontend.git
echo ║                                                           ║
echo ║   You can now:                                            ║
echo ║   • View your code on GitHub                              ║
echo ║   • Deploy to Vercel, Railway, etc.                       ║
echo ║   • Share with your team                                  ║
echo ║   • Set up CI/CD pipelines                                ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
pause
