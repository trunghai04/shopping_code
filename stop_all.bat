@echo off
echo ========================================
echo    STOPPING ALL APPLICATIONS
echo ========================================
echo.

echo 🛑 Dang dung tat ca cac ung dung...
echo.

REM Dừng Node.js processes
echo Dang kill Node.js processes...
taskkill /F /IM node.exe >nul 2>&1

REM Dừng npm processes
echo Dang kill npm processes...
taskkill /F /IM npm.cmd >nul 2>&1

REM Dừng react-scripts
echo Dang kill react-scripts processes...
taskkill /F /FI "WINDOWTITLE eq Server*" >nul 2>&1
taskkill /F /FI "WINDOWTITLE eq Client*" >nul 2>&1
taskkill /F /FI "WINDOWTITLE eq Admin*" >nul 2>&1

timeout /t 2 /nobreak >nul

echo.
echo ========================================
echo    ✅ ALL APPLICATIONS STOPPED
echo ========================================
echo.
pause

