@echo off
echo ========================================
echo Edition Hotel Management System
echo Complete Startup Script
echo ========================================
echo.

REM Check if MySQL is running
echo [1/4] Checking MySQL (XAMPP)...
tasklist /FI "IMAGENAME eq mysqld.exe" 2>NUL | find /I /N "mysqld.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo [OK] MySQL is running
) else (
    echo [WARNING] MySQL is not running!
    echo Please start XAMPP MySQL before continuing.
    echo.
    pause
    exit /b 1
)
echo.

REM Check if backend is running
echo [2/4] Checking backend server...
curl -s http://localhost:5000/api/health >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Backend server is already running
) else (
    echo [INFO] Backend server is not running. Starting it now...
    echo.
    start "Edition Backend Server" cmd /k "cd backend && npm run dev"
    echo Waiting for backend to start...
    timeout /t 5 /nobreak >nul
    
    REM Check again
    curl -s http://localhost:5000/api/health >nul 2>&1
    if %errorlevel% equ 0 (
        echo [OK] Backend server started successfully
    ) else (
        echo [ERROR] Failed to start backend server
        echo Please check backend/logs for errors
        pause
        exit /b 1
    )
)
echo.

REM Check if frontend is running
echo [3/4] Checking frontend server...
curl -s http://localhost:5173 >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Frontend server is already running
) else (
    echo [INFO] Frontend server is not running. Starting it now...
    echo.
    start "Edition Frontend Server" cmd /k "npm run dev"
    echo Waiting for frontend to start...
    timeout /t 5 /nobreak >nul
    echo [OK] Frontend server started
)
echo.

echo [4/4] Opening application in browser...
timeout /t 3 /nobreak >nul
start http://localhost:5173
echo.

echo ========================================
echo System Status:
echo ========================================
echo MySQL:    Running (XAMPP)
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo Admin:    http://localhost:5173/admin
echo ========================================
echo.
echo Press any key to exit...
pause >nul
