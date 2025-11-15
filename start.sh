#!/bin/bash

# Script de démarrage pour ECOM Professional (Linux/Mac)

echo ""
echo "╔════════════════════════════════════════════════╗"
echo "║                                                ║"
echo "║      ECOM PROFESSIONAL - Quick Start          ║"
echo "║                                                ║"
echo "╚════════════════════════════════════════════════╝"
echo ""

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    echo "✗ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✓ Node.js detected"

# Vérifier les dépendances
if [ ! -d "node_modules" ]; then
    echo ""
    echo "Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "✗ Failed to install dependencies"
        exit 1
    fi
    echo "✓ Dependencies installed"
fi

# Vérifier .env
if [ ! -f ".env" ]; then
    echo ""
    echo "Creating .env file..."
    cp .env.example .env
    echo "✓ .env file created"
    echo ""
    echo "Please configure your database settings in .env file"
fi

# Démarrer le serveur
echo ""
echo "╔════════════════════════════════════════════════╗"
echo "║   Starting ECOM Professional Development       ║"
echo "║                                                ║"
echo "║   Server: http://localhost:3000               ║"
echo "║   Admin:  http://localhost:3000/admin         ║"
echo "║                                                ║"
echo "║   Press Ctrl+C to stop the server             ║"
echo "║                                                ║"
echo "╚════════════════════════════════════════════════╝"
echo ""

npm run dev
