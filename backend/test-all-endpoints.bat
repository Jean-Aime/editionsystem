@echo off
echo ========================================
echo Testing ALL API Endpoints
echo ========================================
echo.

echo [1/8] Testing Health Check...
curl -s http://localhost:5000/api/health
echo.
echo.

echo [2/8] Testing Admin Login...
curl -s -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@editionsystem.com\",\"password\":\"admin123\"}" > temp_token.json
type temp_token.json
echo.
echo.

echo [3/8] Testing Guest Login...
curl -s -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"guest@example.com\",\"password\":\"guest123\"}"
echo.
echo.

echo [4/8] Testing Get All Resorts...
curl -s http://localhost:5000/api/resorts | findstr /C:"status" /C:"results"
echo.
echo.

echo [5/8] Testing Get Resort by Slug...
curl -s http://localhost:5000/api/resorts/reethi-rah-maldives | findstr /C:"status" /C:"name"
echo.
echo.

echo [6/8] Testing Room Availability...
curl -s "http://localhost:5000/api/bookings/availability?resortId=6d6f96ec-2eba-4e80-849e-5868d0b1caf8&checkInDate=2026-04-01&checkOutDate=2026-04-05" | findstr /C:"status" /C:"availableRooms"
echo.
echo.

echo [7/8] Testing Get All Bookings (Admin)...
for /f "tokens=*" %%a in ('powershell -Command "(Get-Content temp_token.json | ConvertFrom-Json).data.token"') do set TOKEN=%%a
curl -s http://localhost:5000/api/bookings -H "Authorization: Bearer %TOKEN%" | findstr /C:"status" /C:"results"
echo.
echo.

echo [8/8] Testing User Profile (Admin)...
curl -s http://localhost:5000/api/auth/profile -H "Authorization: Bearer %TOKEN%" | findstr /C:"status" /C:"email"
echo.
echo.

del temp_token.json 2>nul

echo ========================================
echo All Tests Complete!
echo ========================================
pause
