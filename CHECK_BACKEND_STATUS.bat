@echo off
echo ========================================
echo CHECKING BACKEND STATUS
echo ========================================
echo.

echo Checking if backend is running on port 5000...
echo.

timeout /t 2 >nul

curl -s http://localhost:5000/api/health

if %errorlevel% equ 0 (
    echo.
    echo.
    echo ========================================
    echo [SUCCESS] BACKEND IS RUNNING!
    echo ========================================
    echo.
    echo Backend URL: http://localhost:5000
    echo Health Check: http://localhost:5000/api/health
    echo.
    echo You can now:
    echo 1. Start frontend: npm run dev
    echo 2. Login at: http://localhost:5173/admin/login
    echo 3. Use credentials:
    echo    Email: admin@editionsystem.com
    echo    Password: admin123
    echo.
) else (
    echo.
    echo.
    echo ========================================
    echo [ERROR] BACKEND IS NOT RUNNING!
    echo ========================================
    echo.
    echo The backend server is not responding.
    echo.
    echo SOLUTION:
    echo 1. Check your PowerShell/CMD where you ran "npm run dev"
    echo 2. Look for any red error messages
    echo 3. Make sure you see: "Server running on: http://localhost:5000"
    echo.
    echo If you see errors:
    echo - TypeScript errors: Already fixed, nodemon should auto-restart
    echo - Port in use: Kill the process or restart
    echo - Database errors: Make sure MySQL is running in XAMPP
    echo.
)

pause
