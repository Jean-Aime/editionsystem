@echo off
echo ========================================
echo STARTING BACKEND SERVER
echo ========================================
echo.

cd backend

echo Checking if backend is already running...
curl -s http://localhost:5000/api/health >nul 2>&1
if %errorlevel% equ 0 (
    echo.
    echo [WARNING] Backend is already running on port 5000!
    echo.
    pause
    exit /b 0
)

echo Starting backend server...
echo.
echo Backend will run on: http://localhost:5000
echo API Health Check: http://localhost:5000/api/health
echo.
echo Press Ctrl+C to stop the server
echo.

npm run dev
