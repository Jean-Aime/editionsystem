@echo off
echo Installing multer for file uploads...
cd /d "%~dp0"
npm install multer @types/multer
echo.
echo Multer installed successfully!
pause
