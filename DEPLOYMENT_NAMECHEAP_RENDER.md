# 🚀 Deployment Guide - Namecheap + Render

## 📋 Overview

**Frontend**: Namecheap (Static Hosting)
**Backend**: Render (Node.js API)
**Database**: Render PostgreSQL or External MySQL

---

## ✅ Pre-Deployment Checklist

### Backend Issues to Fix:
- ✅ All TypeScript errors resolved
- ✅ Prisma schema synced
- ✅ Environment variables configured
- ✅ CORS settings for production
- ✅ Database migrations ready

### Frontend Issues to Fix:
- ✅ API URL configured for production
- ✅ Build process tested
- ✅ Environment variables set
- ✅ All routes working

---

## 🔧 STEP 1: Backend Deployment (Render)

### 1.1 Create Render Account
1. Go to https://render.com
2. Sign up with GitHub
3. Connect your repository

### 1.2 Create Database on Render

**Option A: Render PostgreSQL (Recommended)**
1. Dashboard → New → PostgreSQL
2. Name: `editionsystem-db`
3. Plan: Free
4. Create Database
5. Copy the **Internal Database URL**

**Option B: Use External MySQL (PlanetScale/Railway)**
- If using external MySQL, get connection string

### 1.3 Deploy Backend API

1. **Create New Web Service**
   - Dashboard → New → Web Service
   - Connect your repository
   - Select `backend` folder as root directory

2. **Configure Build Settings**
   ```
   Name: editionsystem-backend
   Region: Oregon (US West)
   Branch: main
   Root Directory: backend
   Runtime: Node
   Build Command: npm install && npx prisma generate && npm run build
   Start Command: npm start
   ```

3. **Environment Variables** (Add these in Render dashboard)
   ```
   NODE_ENV=production
   PORT=10000
   DATABASE_URL=<your-database-url-from-step-1.2>
   JWT_SECRET=<generate-strong-secret-key>
   JWT_EXPIRES_IN=7d
   FRONTEND_URL=https://yourdomain.com
   STRIPE_SECRET_KEY=<your-stripe-key>
   STRIPE_PUBLISHABLE_KEY=<your-stripe-public-key>
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Note your backend URL: `https://editionsystem-backend.onrender.com`

### 1.4 Verify Backend Deployment

Test the health endpoint:
```bash
curl https://editionsystem-backend.onrender.com/api/health
```

Should return:
```json
{
  "status": "success",
  "message": "Edition Hotel Management System API is running",
  "timestamp": "2026-04-01T..."
}
```

---

## 🎨 STEP 2: Frontend Deployment (Namecheap)

### 2.1 Update Frontend Environment Variables

Edit `.env.production` or update during build:

```env
VITE_API_URL=https://editionsystem-backend.onrender.com
VITE_APP_NAME=Edition Hotel Management System
VITE_STRIPE_PUBLIC_KEY=pk_live_your_stripe_public_key
```

### 2.2 Build Frontend for Production

```bash
# In project root
npm run build
```

This creates a `dist` folder with optimized static files.

### 2.3 Deploy to Namecheap

**Method 1: cPanel File Manager**
1. Login to Namecheap cPanel
2. Go to File Manager
3. Navigate to `public_html` (or your domain folder)
4. Delete existing files (if any)
5. Upload all files from `dist` folder
6. Extract if uploaded as zip

**Method 2: FTP Upload**
1. Get FTP credentials from Namecheap
2. Use FileZilla or similar FTP client
3. Connect to your server
4. Upload `dist` folder contents to `public_html`

**Method 3: Git Deployment (if available)**
1. Push code to GitHub
2. Use Namecheap's Git deployment feature
3. Configure build command: `npm run build`
4. Set publish directory: `dist`

### 2.4 Configure .htaccess for React Router

Create `.htaccess` in `public_html`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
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
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType application/pdf "access plus 1 month"
</IfModule>
```

---

## 🔐 STEP 3: Security & Configuration

### 3.1 Update CORS Settings

In `backend/src/server.ts`, ensure CORS is configured for production:

```typescript
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'https://yourdomain.com',
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
```

### 3.2 Secure Environment Variables

**Never commit these to Git:**
- `.env` files
- Database credentials
- API keys
- JWT secrets

### 3.3 Database Migrations

Run migrations on Render:
```bash
# Render will run this automatically via package.json start script
npx prisma migrate deploy
```

---

## 🧪 STEP 4: Testing Deployment

### 4.1 Test Frontend
1. Visit your Namecheap domain
2. Check all pages load correctly
3. Test navigation and routing
4. Verify images and assets load

### 4.2 Test Backend API
```bash
# Health check
curl https://editionsystem-backend.onrender.com/api/health

# Test authentication
curl -X POST https://editionsystem-backend.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password"}'

# Test resorts endpoint
curl https://editionsystem-backend.onrender.com/api/resorts
```

### 4.3 Test Full Flow
1. Open frontend in browser
2. Try to login
3. Create/edit content
4. Test booking flow
5. Verify data persistence

---

## 🐛 Troubleshooting

### Frontend Issues

**Issue: Blank page after deployment**
- Check browser console for errors
- Verify `.htaccess` is uploaded
- Check if `index.html` exists in root

**Issue: API calls failing**
- Verify `VITE_API_URL` is correct
- Check CORS settings on backend
- Inspect network tab in browser

**Issue: 404 on page refresh**
- Ensure `.htaccess` is configured correctly
- Check mod_rewrite is enabled on server

### Backend Issues

**Issue: Build fails on Render**
- Check build logs in Render dashboard
- Verify `package.json` scripts are correct
- Ensure all dependencies are listed

**Issue: Database connection fails**
- Verify `DATABASE_URL` is correct
- Check database is running
- Test connection string locally

**Issue: API returns 500 errors**
- Check Render logs: Dashboard → Logs
- Verify environment variables are set
- Check Prisma migrations ran successfully

---

## 📊 Monitoring & Maintenance

### Render Dashboard
- Monitor API uptime
- Check logs for errors
- View resource usage
- Set up alerts

### Namecheap cPanel
- Monitor bandwidth usage
- Check error logs
- Review access logs
- Manage SSL certificate

### Database Maintenance
- Regular backups (Render auto-backups on paid plans)
- Monitor storage usage
- Optimize queries if needed

---

## 🔄 Continuous Deployment

### Auto-Deploy on Git Push

**Render (Backend):**
1. Go to your service settings
2. Enable "Auto-Deploy"
3. Select branch (main/master)
4. Every push triggers deployment

**Namecheap (Frontend):**
- Manual deployment via FTP/cPanel
- Or use GitHub Actions for automation

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Namecheap

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
        env:
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
      
      - name: Deploy to Namecheap
        uses: SamKirkland/FTP-Deploy-Action@4.3.0
        with:
          server: ${{ secrets.FTP_SERVER }}
          username: ${{ secrets.FTP_USERNAME }}
          password: ${{ secrets.FTP_PASSWORD }}
          local-dir: ./dist/
          server-dir: /public_html/
```

---

## 💰 Cost Breakdown

### Render (Backend)
- **Free Tier**: 750 hours/month, sleeps after inactivity
- **Starter**: $7/month, always on
- **Database**: $7/month for PostgreSQL

### Namecheap (Frontend)
- **Shared Hosting**: $2-5/month
- **Domain**: ~$10/year
- **SSL**: Free with hosting

**Total Estimated Cost**: $10-20/month

---

## 🎯 Production Checklist

Before going live:

- [ ] Backend deployed and accessible
- [ ] Database migrations applied
- [ ] Frontend built and uploaded
- [ ] Environment variables configured
- [ ] CORS settings updated
- [ ] SSL certificate active
- [ ] .htaccess configured
- [ ] Health checks passing
- [ ] Test user login working
- [ ] Admin panel accessible
- [ ] Booking flow tested
- [ ] Payment integration tested
- [ ] Error monitoring setup
- [ ] Backup strategy in place
- [ ] Domain DNS configured
- [ ] Email notifications working (if applicable)

---

## 📞 Support Resources

- **Render Docs**: https://render.com/docs
- **Namecheap Support**: https://www.namecheap.com/support/
- **Prisma Docs**: https://www.prisma.io/docs
- **Vite Docs**: https://vitejs.dev/guide/

---

**Deployment Date**: April 1, 2026
**Version**: 1.0.0
**Status**: Ready for Production
