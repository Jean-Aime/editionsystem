@echo off
echo Killing all processes on port 5000...
echo.

for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5000') do (
    echo Killing process %%a
    taskkill /F /PID %%a 2>nul
)

echo.
echo Port 5000 should now be free.
echo.
echo Now run: npm run dev
pause
