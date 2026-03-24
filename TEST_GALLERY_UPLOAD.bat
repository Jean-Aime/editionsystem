@echo off
echo Testing Gallery Upload Endpoint...
echo.
echo Make sure:
echo 1. Backend is running on http://localhost:5001
echo 2. You have a valid admin token
echo.
echo Press any key to continue...
pause > nul

echo.
echo Testing /api/upload/images endpoint...
curl -X POST http://localhost:5001/api/upload/images ^
  -H "Authorization: Bearer YOUR_TOKEN_HERE" ^
  -F "images=@test-image.jpg"

echo.
echo.
echo If you see "401 Unauthorized" - you need to login
echo If you see "success" - endpoint is working!
echo.
pause
