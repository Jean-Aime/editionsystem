@echo off
setlocal enabledelayedexpansion

echo ========================================
echo BACKEND STARTUP - FULL DIAGNOSTIC
echo ========================================
echo.

REM Change to backend directory
cd /d "%~dp0backend"

echo [STEP 1/8] Checking Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)
echo [OK] Node.js is installed
echo.

echo [STEP 2/8] Checking MySQL connection...
mysql -u root -e "SELECT 1;" >nul 2>&1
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
echo [OK] MySQL is running
echo.

echo [STEP 3/8] Checking database...
mysql -u root -e "USE editionsystem;" >nul 2>&1
if %errorlevel% neq 0 (
    echo [WARNING] Database 'editionsystem' does not exist
    echo Creating database...
    mysql -u root -e "CREATE DATABASE editionsystem;"
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to create database
        pause
        exit /b 1
    )
    echo [OK] Database created
    
    echo.
    echo [STEP 4/8] Running migrations...
    call npx prisma migrate deploy
    if %errorlevel% neq 0 (
        echo [ERROR] Migration failed
        pause
        exit /b 1
    )
    echo [OK] Migrations complete
    
    echo.
    echo [STEP 5/8] Seeding database...
    call npx ts-node prisma/seed.ts
    if %errorlevel% neq 0 (
        echo [ERROR] Seeding failed
        pause
        exit /b 1
    )
    echo [OK] Database seeded
) else (
    echo [OK] Database exists
    echo.
    echo [STEP 4/8] Checking Prisma client...
    if not exist "node_modules\.prisma\client" (
        echo [WARNING] Prisma client not generated
        echo Generating Prisma client...
        call npx prisma generate
        if %errorlevel% neq 0 (
            echo [ERROR] Failed to generate Prisma client
            pause
            exit /b 1
        )
    )
    echo [OK] Prisma client ready
    echo.
    echo [STEP 5/8] Skipping seed (database exists)
)
echo.

echo [STEP 6/8] Checking dependencies...
if not exist "node_modules" (
    echo [WARNING] Dependencies not installed
    echo Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies
        pause
        exit /b 1
    )
)
echo [OK] Dependencies installed
echo.

echo [STEP 7/8] Checking if port 5000 is available...
netstat -ano | findstr :5000 | findstr LISTENING >nul
if %errorlevel% equ 0 (
    echo [WARNING] Port 5000 is already in use!
    echo.
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000 ^| findstr LISTENING') do (
        set PID=%%a
        echo Process ID using port 5000: !PID!
        echo.
        echo Do you want to kill this process? (Y/N)
        set /p choice=
        if /i "!choice!"=="Y" (
            echo Killing process !PID!...
            taskkill /PID !PID! /F >nul 2>&1
            timeout /t 2 >nul
            echo [OK] Process killed
        ) else (
            echo Please stop the other process manually or change PORT in .env
            pause
            exit /b 1
        )
    )
) else (
    echo [OK] Port 5000 is available
)
echo.

echo [STEP 8/8] Starting backend server...
echo.
echo ========================================
echo BACKEND SERVER STARTING...
echo ========================================
echo.
echo Server will run on: http://localhost:5000
echo API Health Check: http://localhost:5000/api/health
echo.
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

call npm run dev

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Server failed to start!
    echo.
    echo Common issues:
    echo 1. Check if MySQL is running
    echo 2. Check if .env file exists
    echo 3. Check for TypeScript errors
    echo.
    pause
    exit /b 1
)
