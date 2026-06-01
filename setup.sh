#!/bin/bash

# Finance Tracker Pro - Setup Script
# This script automates the setup of the Finance Tracker application

echo "🚀 Finance Tracker Pro - Automated Setup"
echo "======================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Check if MongoDB is accessible
if ! command -v mongosh &> /dev/null; then
    echo "⚠️  MongoDB shell (mongosh) not found. Please ensure MongoDB is installed."
    echo "   You can still proceed if MongoDB is running on your system."
fi

echo ""
echo "📦 Setting up Backend..."
echo "========================"

# Navigate to backend directory
cd backend

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo "⚠️  Please update the .env file with your configuration"
fi

# Install backend dependencies
echo "Installing backend dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Backend dependencies installed successfully"
else
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

echo ""
echo "📦 Setting up Frontend..."
echo "========================="

# Navigate to frontend directory
cd ../frontend

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
fi

# Install frontend dependencies
echo "Installing frontend dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed successfully"
else
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

cd ..

echo ""
echo "✨ Setup completed successfully!"
echo ""
echo "📝 Next steps:"
echo "1. Update backend/.env with your MongoDB URI and other configurations"
echo "2. Update frontend/.env with your API URL"
echo "3. Make sure MongoDB is running"
echo ""
echo "🚀 To start the application:"
echo "   Backend:  cd backend && npm run dev"
echo "   Frontend: cd frontend && npm run dev"
echo ""
echo "📖 For more information, see DEPLOYMENT.md and README.md"
