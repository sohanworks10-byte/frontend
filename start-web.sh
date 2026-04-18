#!/bin/bash

# Devyntra Web Application Startup Script

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                                                           ║"
echo "║   🚀 Starting Devyntra Web Application                   ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Build CSS if needed
if [ ! -f "dist/tailwind.css" ]; then
    echo "🎨 Building CSS..."
    npm run build:css
    echo ""
fi

# Start the server
echo "🌐 Starting web server..."
echo ""
npm start
