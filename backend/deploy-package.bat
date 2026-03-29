@echo off
echo Creating deployment package for Namecheap cPanel...

REM Create deploy directory
if exist deploy rmdir /s /q deploy
mkdir deploy

REM Copy necessary files
echo Copying files...
xcopy /E /I dist deploy\dist
copy package.json deploy\
copy package-lock.json deploy\
xcopy /E /I prisma deploy\prisma

REM Create .env template
echo Creating .env template...
(
echo NODE_ENV=production
echo PORT=3000
echo DATABASE_URL=mysql://username:password@localhost:3306/database
echo JWT_SECRET=change-this-to-a-very-long-random-string
echo JWT_EXPIRES_IN=7d
echo FRONTEND_URL=https://yourdomain.com
) > deploy\.env

REM Create README
echo Creating deployment README...
(
echo DEPLOYMENT PACKAGE FOR NAMECHEAP CPANEL
echo ========================================
echo.
echo 1. Update .env file with your actual values
echo 2. ZIP this entire folder
echo 3. Upload to Namecheap cPanel
echo 4. Extract in editionsystem-backend folder
echo 5. Follow NAMECHEAP_CPANEL_DEPLOYMENT.md guide
echo.
echo Files included:
echo - dist/ ^(compiled backend code^)
echo - package.json
echo - package-lock.json
echo - prisma/ ^(database schema and migrations^)
echo - .env ^(UPDATE THIS!^)
) > deploy\README.txt

echo.
echo ========================================
echo Deployment package created in 'deploy' folder!
echo ========================================
echo.
echo Next steps:
echo 1. Update deploy\.env with your database credentials
echo 2. ZIP the 'deploy' folder
echo 3. Upload to Namecheap cPanel
echo.
pause
