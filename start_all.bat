@echo off
echo ========================================
echo    STARTING ALL APPLICATIONS
echo ========================================
echo.

REM Kiểm tra xem có đang ở thư mục gốc không
if not exist "server_app" (
    echo ❌ Error: Khong tim thay thu muc server_app
    echo    Hay chay file nay tu thu muc goc cua project
    pause
    exit /b 1
)

echo 🚀 Starting Server (Backend)...
start "Server - Backend" cmd /k "cd server_app && npm start"

timeout /t 3 /nobreak >nul

echo 🚀 Starting Client App (Frontend)...
start "Client - Frontend" cmd /k "cd client_app && npm start"

timeout /t 3 /nobreak >nul

echo 🚀 Starting Admin App (Admin Panel)...
start "Admin - Admin Panel" cmd /k "cd admin_app && npm start"

echo.
echo ========================================
echo    ✅ ALL APPLICATIONS STARTED
echo ========================================
echo.
echo 📝 Cac ung dung da duoc mo trong cac cua so rieng:
echo    - Server: http://localhost:8000
echo    - Client: http://localhost:3000
echo    - Admin:  http://localhost:3001
echo.
echo 💡 De dung tat ca, dong cac cua so terminal hoac nhan Ctrl+C trong moi cua so
echo.
pause

