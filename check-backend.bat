@echo off
echo ========================================
echo Edition Hotel Management System
echo Backend Server Checker
echo ========================================
echo.

echo Checking if backend server is running...
echo.

curl -s http://localhost:5000/api/health >nul 2>&1

if %errorlevel% equ 0 (
    echo [SUCCESS] Backend server is running on http://localhost:5000
    echo.
    echo You can now start the frontend:
    echo   npm run dev
    echo.
) else (
    echo [ERROR] Backend server is NOT running!
    echo.
    echo Please start the backend server first:
    echo   cd backend
    echo   npm run dev
    echo.
    echo Then run this script again to verify.
    echo.
)

pause
