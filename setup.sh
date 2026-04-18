#!/bin/bash

# Devyntra Web Application - Complete Setup Script

clear

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                                                           ║"
echo "║   🚀 Devyntra Web Application Setup                      ║"
echo "║                                                           ║"
echo "║   Converting from Desktop to Web...                      ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "   Please install Node.js 16+ from https://nodejs.org"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed!"
    exit 1
fi

echo "✅ npm found: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
echo "   This may take a few minutes..."
echo ""
npm install

if [ $? -ne 0 ]; then
    echo ""
    echo "❌ Failed to install dependencies!"
    exit 1
fi

echo ""
echo "✅ Dependencies installed successfully!"
echo ""

# Build CSS
echo "🎨 Building Tailwind CSS..."
echo ""
npm run build:css

if [ $? -ne 0 ]; then
    echo ""
    echo "❌ Failed to build CSS!"
    exit 1
fi

echo ""
echo "✅ CSS built successfully!"
echo ""

# Make startup script executable
chmod +x start-web.sh 2>/dev/null

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                                                           ║"
echo "║   ✅ Setup Complete!                                      ║"
echo "║                                                           ║"
echo "║   To start the application:                              ║"
echo "║   👉 npm start                                            ║"
echo "║   or                                                      ║"
echo "║   👉 ./start-web.sh                                       ║"
echo "║                                                           ║"
echo "║   Then open your browser to:                             ║"
echo "║   🌐 http://localhost:3456                                ║"
echo "║                                                           ║"
echo "║   📚 Documentation:                                       ║"
echo "║   - QUICKSTART.md - Quick start guide                    ║"
echo "║   - README-WEB.md - Full documentation                   ║"
echo "║   - MIGRATION-GUIDE.md - Migration from desktop          ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# Ask if user wants to start now
read -p "Would you like to start the server now? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "🚀 Starting server..."
    echo ""
    npm start
fi
