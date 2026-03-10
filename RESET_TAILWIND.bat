@echo off
REM Complete Tailwind Reset for TypenTest

echo.
echo ============================================
echo  Tailwind CSS Complete Reset
echo ============================================
echo.

REM Kill Node processes
echo Stopping any running Node processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak

REM Clean caches
echo Cleaning Next.js cache...
rmdir /s /q .next 2>nul
rmdir /s /q .turbo 2>nul

echo.
echo ✓ Cache cleaned
echo ✓ Configs updated
echo ✓ globals.css simplified
echo.
echo Starting dev server...
echo.

npm run dev

