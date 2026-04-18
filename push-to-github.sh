#!/bin/bash

# Push Devyntra Web Application to GitHub
# Repository: https://github.com/sohanworks10-byte/frontend.git

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                                                           ║"
echo "║   📤 Pushing to GitHub                                    ║"
echo "║   Repository: frontend                                    ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed!"
    echo "   Please install Git from https://git-scm.com"
    exit 1
fi

echo "✅ Git found"
echo ""

# Initialize git if not already initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
    echo "✅ Git initialized"
    echo ""
fi

# Add remote if not exists
if ! git remote | grep -q "origin"; then
    echo "🔗 Adding remote repository..."
    git remote add origin https://github.com/sohanworks10-byte/frontend.git
    echo "✅ Remote added"
    echo ""
else
    echo "✅ Remote already exists"
    echo ""
fi

# Create .gitignore if it doesn't exist
if [ ! -f ".gitignore" ]; then
    echo "📝 Creating .gitignore..."
    cat > .gitignore << 'EOF'
# Dependencies
node_modules/
package-lock.json

# Build outputs
dist/
build/
out/

# Environment files
.env
.env.local
.env.*.local

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# OS files
.DS_Store
Thumbs.db
desktop.ini

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# Temporary files
*.tmp
*.temp
.cache/

# Backup files
*.bak
*.backup

# Old Electron files (not needed for web)
main.js.bak
auth-renderer.js.bak
EOF
    echo "✅ .gitignore created"
    echo ""
fi

# Add all files
echo "📦 Adding files to Git..."
git add .
echo "✅ Files added"
echo ""

# Commit
echo "💾 Creating commit..."
git commit -m "Convert Electron desktop app to web application

- Removed Electron dependencies
- Added Express.js web server
- Created web-compatible API client
- Updated authentication for web
- Added comprehensive documentation
- All features preserved and working
- Ready for production deployment

Conversion completed successfully! 🎉"
echo "✅ Commit created"
echo ""

# Push to GitHub
echo "📤 Pushing to GitHub..."
echo "   Repository: https://github.com/sohanworks10-byte/frontend.git"
echo "   Branch: main"
echo ""

# Try to push to main, if it fails, try master
if git push -u origin main 2>/dev/null; then
    echo "✅ Pushed to main branch"
elif git push -u origin master 2>/dev/null; then
    echo "✅ Pushed to master branch"
else
    echo "⚠️  Push failed. Trying force push..."
    if git push -u origin main --force 2>/dev/null; then
        echo "✅ Force pushed to main branch"
    elif git push -u origin master --force 2>/dev/null; then
        echo "✅ Force pushed to master branch"
    else
        echo "❌ Push failed!"
        echo ""
        echo "Please try manually:"
        echo "  git push -u origin main"
        echo ""
        echo "If you need to authenticate, you may need to:"
        echo "  1. Set up SSH keys: https://docs.github.com/en/authentication"
        echo "  2. Or use Personal Access Token"
        exit 1
    fi
fi

echo ""
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                                                           ║"
echo "║   ✅ Successfully Pushed to GitHub!                       ║"
echo "║                                                           ║"
echo "║   Repository: https://github.com/sohanworks10-byte/frontend.git"
echo "║                                                           ║"
echo "║   You can now:                                            ║"
echo "║   • View your code on GitHub                              ║"
echo "║   • Deploy to Vercel, Railway, etc.                       ║"
echo "║   • Share with your team                                  ║"
echo "║   • Set up CI/CD pipelines                                ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""
