@echo off
REM Setup and run TypenTest application

echo ===============================================
echo TypenTest - Complete Setup and Launch
echo ===============================================
echo.

echo Step 1: Syncing database schema...
cd /d c:\Users\harsh\Documents\TypenTest
call npm run db:push
echo.

echo Step 2: Seeding database with test data...
call npm run db:seed
echo.

echo Step 3: Starting development server...
call npm run dev

pause
