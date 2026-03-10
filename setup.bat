@echo off
REM TypenTest - Complete Project Setup Script for Windows
REM This script sets up the entire TypenTest application

echo.
echo 🚀 TypenTest - Setup Wizard
echo ==================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js version: %NODE_VERSION%

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm is not installed
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✅ npm version: %NPM_VERSION%
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed
echo.

REM Check for .env.local
if not exist .env.local (
    echo ⚠️  .env.local not found. Creating from .env.example...
    copy .env.example .env.local
    echo 📝 Please update .env.local with your database URL and other settings
    echo.
)

REM Generate Prisma Client
echo 🔧 Generating Prisma Client...
call npm run generate
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  Could not generate Prisma Client
)

echo ✅ Prisma Client generated
echo.

REM Attempt to sync database
echo 📊 Syncing database schema...
call npm run db:push
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  Could not sync database. Make sure PostgreSQL is running and DATABASE_URL is correct.
)

echo.
echo ==================================
echo 🎉 Setup complete!
echo.
echo Next steps:
echo 1. Update .env.local with your database credentials
echo 2. Start the development server: npm run dev
echo 3. Optionally seed sample data: npm run db:seed
echo 4. Visit http://localhost:3000
echo.
echo For more information, see:
echo - QUICK_START.md
echo - SETUP.md
echo - README.md
echo.
pause
