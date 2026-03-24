@echo off
echo ========================================
echo CHECKING BACKEND CONNECTION
echo ========================================
echo.

echo Testing port 5000...
curl -s http://localhost:5000/api/health
echo.
echo.

echo Testing port 5001...
curl -s http://localhost:5001/api/health
echo.
echo.

echo Checking what's running on ports...
netstat -ano | findstr :5000
netstat -ano | findstr :5001
echo.

echo ========================================
echo If you see JSON response above, backend is working!
echo Note which port (5000 or 5001) returned the response.
echo Update .env to match that port.
echo ========================================
pause
