@echo off
echo ========================================
echo EDITION HOTEL MANAGEMENT SYSTEM
echo Backend Setup Script
echo ========================================
echo.

cd backend

echo [1/5] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo.

echo [2/5] Generating Prisma Client...
call npm run prisma:generate
if %errorlevel% neq 0 (
    echo ERROR: Failed to generate Prisma Client
    pause
    exit /b 1
)
echo.

echo [3/5] Running database migrations...
echo Please enter migration name when prompted (e.g., "initial_setup")
call npm run prisma:migrate
if %errorlevel% neq 0 (
    echo ERROR: Failed to run migrations
    pause
    exit /b 1
)
echo.

echo [4/5] Seeding database...
call npm run prisma:seed
if %errorlevel% neq 0 (
    echo ERROR: Failed to seed database
    pause
    exit /b 1
)
echo.

echo [5/5] Setup complete!
echo.
echo ========================================
echo SETUP SUCCESSFUL!
echo ========================================
echo.
echo Default credentials:
echo Admin: admin@editionsystem.com / admin123
echo Guest: guest@example.com / guest123
echo.
echo To start the server, run:
echo   cd backend
echo   npm run dev
echo.
echo Server will run on: http://localhost:5000
echo.
pause
