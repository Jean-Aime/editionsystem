@echo off
echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║     MPHO EDITIONS - BACKEND STARTUP VERIFICATION         ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

REM Check if .env file exists
if not exist ".env" (
    echo ❌ ERROR: .env file not found!
    echo.
    echo 🔧 SOLUTION: Copy .env.example to .env and configure it
    echo    Command: copy .env.example .env
    echo.
    pause
    exit /b 1
)

echo ✅ .env file found
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo ❌ ERROR: node_modules not found!
    echo.
    echo 🔧 SOLUTION: Install dependencies
    echo    Command: npm install
    echo.
    pause
    exit /b 1
)

echo ✅ Dependencies installed
echo.

REM Check if Prisma Client is generated
if not exist "node_modules\.prisma\client" (
    echo ⚠️  WARNING: Prisma Client not generated
    echo.
    echo 🔧 Generating Prisma Client...
    call npm run prisma:generate
    echo.
)

echo ✅ Prisma Client ready
echo.

REM Test database connection
echo 🔍 Testing database connection...
echo.
call npm run test:db

if errorlevel 1 (
    echo.
    echo ❌ DATABASE CONNECTION FAILED!
    echo.
    echo 🔧 TROUBLESHOOTING STEPS:
    echo    1. Make sure PostgreSQL is running
    echo    2. Open pgAdmin and verify connection
    echo    3. Check DATABASE_URL in .env file
    echo    4. Ensure database 'editionsystem' exists
    echo    5. Run migrations: npm run prisma:migrate
    echo.
    pause
    exit /b 1
)

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║              BACKEND READY TO START                       ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
echo 🚀 Starting backend server...
echo.

call npm run dev
