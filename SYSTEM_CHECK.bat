@echo off
echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║     MPHO EDITIONS - FULL STACK SYSTEM CHECK              ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

set ERROR_COUNT=0

REM ============================================
REM CHECK 1: Node.js Installation
REM ============================================
echo 🔍 CHECK 1: Node.js Installation
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js not found
    set /a ERROR_COUNT+=1
) else (
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    echo ✅ Node.js installed: %NODE_VERSION%
)
echo.

REM ============================================
REM CHECK 2: PostgreSQL Service
REM ============================================
echo 🔍 CHECK 2: PostgreSQL Service
sc query postgresql-x64-16 >nul 2>&1
if errorlevel 1 (
    echo ⚠️  PostgreSQL service not found (might be using different version)
    echo    Please verify PostgreSQL is running in pgAdmin
) else (
    sc query postgresql-x64-16 | find "RUNNING" >nul
    if errorlevel 1 (
        echo ❌ PostgreSQL service not running
        set /a ERROR_COUNT+=1
    ) else (
        echo ✅ PostgreSQL service running
    )
)
echo.

REM ============================================
REM CHECK 3: Backend Configuration
REM ============================================
echo 🔍 CHECK 3: Backend Configuration
if not exist "backend\.env" (
    echo ❌ Backend .env file missing
    set /a ERROR_COUNT+=1
) else (
    echo ✅ Backend .env file exists
    
    REM Check for required variables
    findstr /C:"DATABASE_URL" backend\.env >nul
    if errorlevel 1 (
        echo ❌ DATABASE_URL not configured
        set /a ERROR_COUNT+=1
    ) else (
        echo ✅ DATABASE_URL configured
    )
    
    findstr /C:"JWT_SECRET" backend\.env >nul
    if errorlevel 1 (
        echo ❌ JWT_SECRET not configured
        set /a ERROR_COUNT+=1
    ) else (
        echo ✅ JWT_SECRET configured
    )
)
echo.

REM ============================================
REM CHECK 4: Frontend Configuration
REM ============================================
echo 🔍 CHECK 4: Frontend Configuration
if not exist ".env" (
    echo ❌ Frontend .env file missing
    set /a ERROR_COUNT+=1
) else (
    echo ✅ Frontend .env file exists
    
    findstr /C:"VITE_API_URL" .env >nul
    if errorlevel 1 (
        echo ❌ VITE_API_URL not configured
        set /a ERROR_COUNT+=1
    ) else (
        echo ✅ VITE_API_URL configured
    )
)
echo.

REM ============================================
REM CHECK 5: Backend Dependencies
REM ============================================
echo 🔍 CHECK 5: Backend Dependencies
if not exist "backend\node_modules" (
    echo ❌ Backend dependencies not installed
    echo    Run: cd backend ^&^& npm install
    set /a ERROR_COUNT+=1
) else (
    echo ✅ Backend dependencies installed
)
echo.

REM ============================================
REM CHECK 6: Frontend Dependencies
REM ============================================
echo 🔍 CHECK 6: Frontend Dependencies
if not exist "node_modules" (
    echo ❌ Frontend dependencies not installed
    echo    Run: npm install
    set /a ERROR_COUNT+=1
) else (
    echo ✅ Frontend dependencies installed
)
echo.

REM ============================================
REM CHECK 7: Prisma Client
REM ============================================
echo 🔍 CHECK 7: Prisma Client
if not exist "backend\node_modules\.prisma\client" (
    echo ❌ Prisma Client not generated
    echo    Run: cd backend ^&^& npm run prisma:generate
    set /a ERROR_COUNT+=1
) else (
    echo ✅ Prisma Client generated
)
echo.

REM ============================================
REM CHECK 8: Database Schema
REM ============================================
echo 🔍 CHECK 8: Database Schema
if not exist "backend\prisma\schema.prisma" (
    echo ❌ Prisma schema not found
    set /a ERROR_COUNT+=1
) else (
    echo ✅ Prisma schema exists
)
echo.

REM ============================================
REM CHECK 9: Port Availability
REM ============================================
echo 🔍 CHECK 9: Port Availability
netstat -ano | findstr ":5000" >nul
if errorlevel 1 (
    echo ✅ Port 5000 available
) else (
    echo ⚠️  Port 5000 in use (backend might be running)
)

netstat -ano | findstr ":5173" >nul
if errorlevel 1 (
    echo ✅ Port 5173 available
) else (
    echo ⚠️  Port 5173 in use (frontend might be running)
)
echo.

REM ============================================
REM SUMMARY
REM ============================================
echo ╔═══════════════════════════════════════════════════════════╗
echo ║                    SYSTEM CHECK SUMMARY                   ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

if %ERROR_COUNT% EQU 0 (
    echo ✅ ALL CHECKS PASSED!
    echo.
    echo 🚀 Your system is ready to run Mpho Editions
    echo.
    echo 📋 NEXT STEPS:
    echo    1. Start Backend:  cd backend ^&^& npm run dev
    echo    2. Start Frontend: npm run dev
    echo    3. Open Browser:   http://localhost:5173
    echo.
) else (
    echo ❌ FOUND %ERROR_COUNT% ISSUE(S)
    echo.
    echo 🔧 PLEASE FIX THE ISSUES ABOVE BEFORE STARTING
    echo.
    echo 📋 QUICK FIX COMMANDS:
    echo    • Install backend deps:  cd backend ^&^& npm install
    echo    • Install frontend deps: npm install
    echo    • Generate Prisma:       cd backend ^&^& npm run prisma:generate
    echo    • Create backend .env:   copy backend\.env.example backend\.env
    echo    • Create frontend .env:  copy .env.example .env
    echo.
)

pause
