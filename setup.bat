@echo off
REM Finance Tracker Pro - Setup Script for Windows
REM This script automates the setup of the Finance Tracker application

echo.
echo 🚀 Finance Tracker Pro - Automated Setup
echo =======================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    echo    Download from: https://nodejs.org/
    exit /b 1
)

echo ✅ Node.js version:
node --version
echo.

echo 📦 Setting up Backend...
echo =========================
cd backend

REM Create .env file if it doesn't exist
if not exist .env (
    echo Creating .env file from .env.example...
    copy .env.example .env
    echo ⚠️  Please update the .env file with your configuration
)

REM Install backend dependencies
echo Installing backend dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install backend dependencies
    exit /b 1
)

echo ✅ Backend dependencies installed successfully
echo.

echo 📦 Setting up Frontend...
echo ==========================
cd ..\frontend

REM Create .env file if it doesn't exist
if not exist .env (
    echo Creating .env file from .env.example...
    copy .env.example .env
)

REM Install frontend dependencies
echo Installing frontend dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install frontend dependencies
    exit /b 1
)

echo ✅ Frontend dependencies installed successfully
cd ..

echo.
echo ✨ Setup completed successfully!
echo.
echo 📝 Next steps:
echo 1. Update backend\.env with your MongoDB URI and other configurations
echo 2. Update frontend\.env with your API URL
echo 3. Make sure MongoDB is running
echo.
echo 🚀 To start the application:
echo    Backend:  cd backend ^& npm run dev
echo    Frontend: cd frontend ^& npm run dev
echo.
echo 📖 For more information, see DEPLOYMENT.md and README.md
echo.
pause
