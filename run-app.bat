@echo off
echo Stopping any existing Node processes...
taskkill /F /IM node.exe 2>/dev/null
echo Starting React development server...
cd /d "%%~dp0"
call npm start
pause
