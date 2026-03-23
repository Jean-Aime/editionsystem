@echo off
echo ========================================
echo TESTING BACKEND CONNECTION
echo ========================================
echo.

echo Testing: http://localhost:5000/api/health
echo.

curl -s http://localhost:5000/api/health

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Cannot connect to backend!
    echo.
    echo Backend is NOT running.
    echo.
    echo SOLUTION:
    echo 1. Run: START_BACKEND_COMPLETE.bat
    echo 2. Wait for "Server running" message
    echo 3. Run this test again
    echo.
) else (
    echo.
    echo.
    echo [SUCCESS] Backend is running!
    echo.
)

pause
