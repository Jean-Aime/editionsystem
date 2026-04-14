# 🚀 Complete Namecheap cPanel Deployment Guide

## 📋 Full Deployment on Namecheap cPanel

This guide will help you deploy your entire MPHO EDITION system on Namecheap cPanel hosting using the "Setup Node.js App" feature.

---

## 🎯 What We'll Deploy

- ✅ **Frontend**: React app (static files in public_html)
- ✅ **Backend**: Node.js/Express API (using cPanel Node.js App)
- ✅ **Database**: MySQL (cPanel MySQL database)

---

## 📦 PART 1: PREPARE YOUR APPLICATION

### Step 1: Build Frontend

```bash
# In your project root
npm run build
```

This creates a `dist` folder with your React app.

### Step 2: Build Backend

```bash
cd backend
npm run build
```

This creates a `dist` folder with compiled JavaScript.

### Step 3: Prepare Backend Package

Create a deployment package with only necessary files:

```bash
# In backend folder, create a deployment folder
mkdir deploy
cp -r dist deploy/
cp package.json deploy/
cp package-lock.json deploy/
cp -r prisma deploy/
cp .env.example deploy/.env
```

---

## 🗄️ PART 2: SET UP MySQL DATABASE

### Step 1: Login to cPanel

1. Go to namecheap.com → Account → Hosting List
2. Click "Manage" next to your hosting
3. Click "cPanel"

### Step 2: Create MySQL Database

1. In cPanel, find **"MySQL Databases"**
2. Create new database:
   - Database Name: `editionsystem`
   - Click "Create Database"

### Step 3: Create MySQL User

1. Scroll to "MySQL Users"
2. Create new user:
   - Username: `editionuser`
   - Password: (generate strong password)
   - Click "Create User"

### Step 4: Add User to Database

1. Scroll to "Add User to Database"
2. Select user: `editionuser`
3. Select database: `editionsystem`
4. Click "Add"
5. Grant **ALL PRIVILEGES**
6. Click "Make Changes"

### Step 5: Note Database Connection Details

You'll need these for later:
```
Database Name: yourusername_editionsystem
Database User: yourusername_editionuser
Database Password: (your password)
Database Host: localhost
```

---

## 🖥️ PART 3: DEPLOY NODE.JS BACKEND

### Step 1: Create Application Folder

1. In cPanel, open **"File Manager"**
2. Navigate to your home directory (not public_html)
3. Create new folder: `editionsystem-backend`
4. Upload your backend files to this folder:
   - Upload the `deploy` folder contents
   - Or upload a ZIP and extract it

### Step 2: Set Up Node.js App in cPanel

1. In cPanel, find **"Setup Node.js App"**
2. Click "Create Application"

**Configuration:**
- **Node.js version**: Select latest (18.x or 20.x)
- **Application mode**: Production
- **Application root**: `editionsystem-backend`
- **Application URL**: Choose a subdomain (e.g., `api.yourdomain.com`) or use main domain
- **Application startup file**: `dist/server.js`
- **Passenger log file**: Leave default

3. Click "Create"

### Step 3: Configure Environment Variables

In the Node.js App interface:

1. Scroll to "Environment variables"
2. Add these variables:

```
NODE_ENV=production
PORT=3000
DATABASE_URL=mysql://yourusername_editionuser:password@localhost:3306/yourusername_editionsystem
JWT_SECRET=your-super-secret-production-jwt-key-min-32-chars
JWT_EXPIRES_IN=7d
FRONTEND_URL=https://yourdomain.com
```

**Important**: Replace:
- `yourusername_editionuser` with your actual database user
- `password` with your database password
- `yourusername_editionsystem` with your actual database name
- `yourdomain.com` with your actual domain

### Step 4: Install Dependencies

1. In the Node.js App interface, click **"Run NPM Install"**
2. Wait for installation to complete (may take 2-3 minutes)

### Step 5: Generate Prisma Client

1. In cPanel, open **"Terminal"** (or use SSH)
2. Navigate to your backend folder:
   ```bash
   cd editionsystem-backend
   ```
3. Generate Prisma client:
   ```bash
   npx prisma generate
   ```
4. Run database migrations:
   ```bash
   npx prisma migrate deploy
   ```

### Step 6: Start the Application

1. Go back to "Setup Node.js App"
2. Click on your application
3. Click **"Restart"** or **"Start"**
4. Check status - should show "Running"

### Step 7: Configure Domain/Subdomain

**Option A: Use Subdomain for API**

1. In cPanel, go to **"Subdomains"**
2. Create subdomain: `api.yourdomain.com`
3. Point it to `editionsystem-backend` folder
4. In Node.js App, update Application URL to `api.yourdomain.com`

**Option B: Use Path on Main Domain**

We'll configure this with .htaccess in the next section.

---

## 🌐 PART 4: DEPLOY FRONTEND

### Step 1: Upload Frontend Files

1. In cPanel **File Manager**, navigate to `public_html`
2. Delete default files (index.html, etc.)
3. Upload all files from your `dist` folder
4. Make sure `index.html` is in the root of `public_html`

### Step 2: Create .htaccess for Routing

Create `public_html/.htaccess`:

```apache
# React Router - SPA routing
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Proxy API requests to Node.js app (if using main domain)
  RewriteCond %{REQUEST_URI} ^/api/
  RewriteRule ^api/(.*)$ http://localhost:3000/api/$1 [P,L]
  
  # React Router - serve index.html for all routes
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>

# Enable GZIP compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Browser caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType application/json "access plus 1 week"
</IfModule>

# Security headers
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-XSS-Protection "1; mode=block"
</IfModule>
```

### Step 3: Update API URL in Frontend

**Option A: If using subdomain (api.yourdomain.com)**

Create `public_html/config.js`:

```javascript
window.ENV = {
  VITE_API_URL: 'https://api.yourdomain.com',
  VITE_APP_NAME: 'MPHO EDITION'
};
```

Add to `public_html/index.html` before closing `</head>`:

```html
<script src="/config.js"></script>
```

**Option B: If using main domain with /api path**

Create `public_html/config.js`:

```javascript
window.ENV = {
  VITE_API_URL: 'https://yourdomain.com',
  VITE_APP_NAME: 'MPHO EDITION'
};
```

---

## 🔒 PART 5: INSTALL SSL CERTIFICATE

### Step 1: Enable SSL in cPanel

1. In cPanel, go to **"SSL/TLS Status"**
2. Select your domain
3. Click **"Run AutoSSL"**
4. Wait for SSL certificate to be installed (2-5 minutes)

### Step 2: Force HTTPS

Add to the TOP of `public_html/.htaccess`:

```apache
# Force HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

---

## 🧪 PART 6: TEST YOUR DEPLOYMENT

### Step 1: Test Backend API

Visit in browser:
```
https://yourdomain.com/api/health
```

or

```
https://api.yourdomain.com/api/health
```

Should return: `{"status":"ok"}`

### Step 2: Test Database Connection

```
https://yourdomain.com/api/resorts
```

Should return resorts data (or empty array if no data yet)

### Step 3: Test Frontend

1. Visit `https://yourdomain.com`
2. Frontend should load
3. Open browser DevTools → Network tab
4. Try logging in
5. Check API calls are working

---

## 📊 PART 7: SEED DATABASE (OPTIONAL)

### Create Admin User

1. In cPanel, open **"phpMyAdmin"**
2. Select your database
3. Click "SQL" tab
4. Run this query (replace password hash):

```sql
-- First, generate password hash using bcrypt
-- You can use: https://bcrypt-generator.com/
-- Password: Admin@123
-- Hash: $2a$10$... (generate this)

INSERT INTO users (id, email, password, firstName, lastName, role, isActive, createdAt, updatedAt)
VALUES (
  UUID(),
  'admin@mphoedition.com',
  '$2a$10$YourBcryptHashHere',
  'Admin',
  'User',
  'SUPER_ADMIN',
  1,
  NOW(),
  NOW()
);
```

### Import Sample Data

If you have a SQL backup from your local database:

1. Export from local XAMPP:
   ```bash
   C:\xampp\mysql\bin\mysqldump.exe -u root editionsystem > backup.sql
   ```

2. In cPanel phpMyAdmin:
   - Select your database
   - Click "Import"
   - Choose your `backup.sql` file
   - Click "Go"

---

## 🔧 TROUBLESHOOTING

### Node.js App Won't Start

**Check logs:**
1. In "Setup Node.js App", click your app
2. Scroll to "Passenger log file"
3. Click "View" to see error logs

**Common issues:**
- Missing environment variables
- Database connection failed
- Prisma client not generated

**Fix:**
```bash
# In Terminal
cd editionsystem-backend
npx prisma generate
npm install
```

### Database Connection Error

**Check:**
1. Database name includes your cPanel username prefix
2. Password is correct
3. User has ALL PRIVILEGES on database

**Test connection in Terminal:**
```bash
mysql -u yourusername_editionuser -p yourusername_editionsystem
```

### Frontend Shows "Failed to fetch"

**Check:**
1. Backend is running (check Node.js App status)
2. API URL is correct in `config.js`
3. CORS is configured in backend
4. .htaccess proxy rules are correct

### SSL Certificate Issues

**Fix:**
1. Go to SSL/TLS Status
2. Run AutoSSL again
3. Wait 5-10 minutes
4. Clear browser cache

---

## 📝 DEPLOYMENT CHECKLIST

- [ ] Built frontend (`npm run build`)
- [ ] Built backend (`cd backend && npm run build`)
- [ ] Created MySQL database in cPanel
- [ ] Created MySQL user with privileges
- [ ] Uploaded backend files to `editionsystem-backend`
- [ ] Created Node.js App in cPanel
- [ ] Configured environment variables
- [ ] Ran NPM Install
- [ ] Generated Prisma client
- [ ] Ran database migrations
- [ ] Started Node.js app
- [ ] Uploaded frontend files to `public_html`
- [ ] Created .htaccess for routing
- [ ] Created config.js with API URL
- [ ] Installed SSL certificate
- [ ] Tested backend API endpoints
- [ ] Tested frontend loading
- [ ] Tested login functionality
- [ ] Seeded database with admin user

---

## 🎯 QUICK REFERENCE

**cPanel Sections Used:**
- File Manager
- MySQL Databases
- Setup Node.js App
- Terminal
- phpMyAdmin
- SSL/TLS Status
- Subdomains (optional)

**Important Paths:**
- Frontend: `/public_html/`
- Backend: `/editionsystem-backend/`
- Node.js startup: `dist/server.js`

**Important URLs:**
- Frontend: `https://yourdomain.com`
- Backend API: `https://yourdomain.com/api` or `https://api.yourdomain.com`

---

## 💡 TIPS

1. **Keep backups**: Export database regularly via phpMyAdmin
2. **Monitor logs**: Check Passenger logs if issues occur
3. **Update regularly**: Keep Node.js version updated in cPanel
4. **Use subdomain**: Easier to manage API separately
5. **Test locally first**: Always test changes locally before deploying

---

## 📞 NEED HELP?

If you encounter issues:
1. Check the Troubleshooting section
2. Review cPanel error logs
3. Check Passenger log file in Node.js App
4. Verify all environment variables are set correctly

---

**🎉 Your MPHO EDITION system is now fully deployed on Namecheap cPanel!**
