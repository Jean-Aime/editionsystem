@echo off
echo ========================================
echo BACKEND STARTUP DIAGNOSTIC
echo ========================================
echo.

cd backend

echo [1/6] Checking MySQL connection...
echo.

REM Try to connect to MySQL
mysql -u root -e "SELECT 1;" 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Cannot connect to MySQL!
    echo.
    echo SOLUTION:
    echo 1. Open XAMPP Control Panel
    echo 2. Click START next to MySQL
    echo 3. Wait for green indicator
    echo 4. Run this script again
    echo.
    pause
    exit /b 1
)
echo [OK] MySQL is running!
echo.

echo [2/6] Checking if database exists...
mysql -u root -e "USE editionsystem;" 2>nul
if %errorlevel% neq 0 (
    echo [WARNING] Database 'editionsystem' does not exist!
    echo Creating database...
    mysql -u root -e "CREATE DATABASE editionsystem;"
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to create database!
        pause
        exit /b 1
    )
    echo [OK] Database created!
    echo.
    
    echo [3/6] Running migrations...
    call npx prisma migrate dev --name init
    if %errorlevel% neq 0 (
        echo [ERROR] Migration failed!
        pause
        exit /b 1
    )
    echo [OK] Migrations complete!
    echo.
    
    echo [4/6] Seeding database...
    call npm run prisma:seed
    if %errorlevel% neq 0 (
        echo [ERROR] Seeding failed!
        pause
        exit /b 1
    )
    echo [OK] Database seeded!
) else (
    echo [OK] Database exists!
    echo.
    echo [3/6] Checking Prisma client...
    if not exist "node_modules\.prisma\client" (
        echo [WARNING] Prisma client not generated!
        echo Generating Prisma client...
        call npx prisma generate
    ) else (
        echo [OK] Prisma client ready!
    )
)
echo.

echo [5/6] Checking if port 5000 is available...
netstat -ano | findstr :5000 | findstr LISTENING >nul
if %errorlevel% equ 0 (
    echo [WARNING] Port 5000 is already in use!
    echo.
    echo Another process is using port 5000.
    echo Do you want to kill it? (Y/N)
    set /p choice=
    if /i "%choice%"=="Y" (
        for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000 ^| findstr LISTENING') do (
            echo Killing process %%a...
            taskkill /PID %%a /F
        )
        timeout /t 2 >nul
    ) else (
        echo Please stop the other process manually or change the PORT in .env
        pause
        exit /b 1
    )
)
echo [OK] Port 5000 is available!
echo.

echo [6/6] Starting backend server...
echo.
echo ========================================
echo Backend will run on: http://localhost:5000
echo API Health: http://localhost:5000/api/health
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

npm run dev
