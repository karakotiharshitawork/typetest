@echo off
REM TypenTest - Quick Setup Script for Windows
REM Copy-paste the commands below into your terminal to fully setup and run the project

color 0A
title TypenTest - Setup

echo.
echo ========================================
echo   TypenTest - Setup Script
echo ========================================
echo.

REM Step 1: Install dependencies
echo [1/4] Installing dependencies...
echo Please wait, this may take 2-3 minutes...
call npm install
if errorlevel 1 (
    echo Error installing dependencies
    pause
    exit /b 1
)

REM Step 2: Setup database
echo.
echo [2/4] Setting up database...
echo Make sure PostgreSQL is running and configured in .env.local
call npm run db:push
if errorlevel 1 (
    echo Warning: Database push failed. Check your PostgreSQL connection.
)

REM Step 3: Seed database
echo.
echo [3/4] Seeding database with test data...
call npm run db:seed
if errorlevel 1 (
    echo Warning: Database seed failed.
)

REM Step 4: Start development server
echo.
echo [4/4] Starting development server...
echo.
echo ========================================
echo.
echo Success! Your app is starting...
echo.
echo Visit: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

call npm run dev

pause
