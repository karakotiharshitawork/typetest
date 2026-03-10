@echo off
REM Kill any running Node processes
taskkill /F /IM node.exe 2>nul

REM Clean caches
echo Cleaning cache...
rmdir /s /q .next 2>nul
rmdir /s /q .turbo 2>nul
del package-lock.json 2>nul

REM Clear npm cache
echo Clearing npm cache...
call npm cache clean --force --yes 2>nul

REM Reinstall
echo Installing dependencies...
call npm install

REM Start dev server
echo Starting dev server...
call npm run dev

pause
