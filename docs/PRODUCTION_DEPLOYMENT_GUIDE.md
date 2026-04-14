# 🚀 Production Deployment Guide - MPHO EDITION System

## 📋 Current Setup
- **Frontend**: Namecheap (Static hosting)
- **Backend**: Render (Node.js + Express)
- **Database**: PostgreSQL (Render or external)
- **Images**: Cloudinary

---

## 🔄 UPDATE EXISTING DEPLOYMENT

### STEP 1: Update Backend on Render

#### 1.1 Push Latest Code to GitHub
```bash
# Already done! Your latest code is on GitHub (commit bb5df13)
git pull origin main  # Make sure you're up to date
```

#### 1.2 Update Render Environment Variables

Go to your Render dashboard → Your backend service → Environment

**Add/Update these variables:**

```env
NODE_ENV=production
DATABASE_URL=postgresql://user:password@host:port/database
JWT_SECRET=your-production-jwt-secret-min-32-chars
JWT_EXPIRES_IN=7d
FRONTEND_URL=https://your-namecheap-domain.com
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
STRIPE_SECRET_KEY=sk_live_your_stripe_key
STRIPE_PUBLISHABLE_KEY=pk_live_your_stripe_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
```

#### 1.3 Trigger Manual Deploy on Render

1. Go to Render dashboard
2. Click on your backend service
3. Click "Manual Deploy" → "Deploy latest commit"
4. Wait for deployment to complete
5. Check logs for any errors

#### 1.4 Verify Backend is Running

Test your backend API:
```bash
curl https://your-backend.onrender.com/api/health
```

Should return: `{"status":"ok"}`

---

### STEP 2: Update Frontend on Namecheap

#### 2.1 Build Production Frontend

```bash
# In your project root
npm run build
```

This creates a `dist` folder with your production files.

#### 2.2 Update Environment Variables for Production

Before building, make sure your `.env` file has the production backend URL:

```env
VITE_API_URL=https://your-backend.onrender.com
VITE_STRIPE_PUBLIC_KEY=pk_live_your_stripe_key
VITE_APP_NAME=MPHO EDITION
```

**Then rebuild:**
```bash
npm run build
```

#### 2.3 Upload to Namecheap

**Option A: Via cPanel File Manager**
1. Log in to Namecheap cPanel
2. Go to File Manager
3. Navigate to `public_html` (or your domain's root folder)
4. Delete old files (keep `.htaccess` if exists)
5. Upload all files from `dist` folder
6. Extract if uploaded as zip

**Option B: Via FTP**
1. Use FileZilla or any FTP client
2. Connect to your Namecheap FTP
3. Navigate to `public_html`
4. Upload all files from `dist` folder

#### 2.4 Create/Update .htaccess for React Router

Create `.htaccess` in your `public_html` folder:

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
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType text/javascript "access plus 1 month"
</IfModule>
```

---

### STEP 3: Run Database Migrations on Render

Since you added the `inclusions` field and cascade deletes, you need to run migrations:

**Option A: Automatic (via render.yaml)**
- Already configured in `render.yaml` with `npx prisma db push --accept-data-loss`
- Will run automatically on deploy

**Option B: Manual (via Render Shell)**
1. Go to Render dashboard → Your backend service
2. Click "Shell" tab
3. Run:
```bash
npx prisma migrate deploy
```

---

### STEP 4: Verify Everything Works

#### 4.1 Test Backend API
```bash
# Health check
curl https://your-backend.onrender.com/api/health

# Test resorts endpoint
curl https://your-backend.onrender.com/api/resorts

# Test rooms endpoint
curl https://your-backend.onrender.com/api/rooms/resort/YOUR_RESORT_ID
```

#### 4.2 Test Frontend
1. Visit your Namecheap domain
2. Open browser console (F12)
3. Check for any errors
4. Test these features:
   - ✅ Homepage loads
   - ✅ Resorts page displays
   - ✅ Room details show
   - ✅ Calendar pricing works
   - ✅ Admin login works
   - ✅ Admin can add/edit/delete rooms
   - ✅ Images upload to Cloudinary
   - ✅ Room inclusions field shows

#### 4.3 Check CORS
If you get CORS errors:
1. Verify `FRONTEND_URL` in Render matches your Namecheap domain exactly
2. Check backend CORS configuration in `server.ts`

---

## 🆕 DEPLOY NEW INSTANCE (Alternative)

If you want to create a completely new deployment:

### New Backend on Render

1. **Create New Web Service**
   - Connect GitHub repository
   - Select `backend` folder as root
   - Use the `render.yaml` configuration

2. **Create PostgreSQL Database**
   - Add PostgreSQL database in Render
   - Copy `DATABASE_URL` to backend environment variables

3. **Configure Environment Variables** (same as above)

4. **Deploy**

### New Frontend on Namecheap

1. **Create New Subdomain** (if needed)
   - e.g., `new.yourdomain.com`

2. **Build and Upload** (same process as above)

---

## 🔧 Key Differences from Local

### Environment Variables
**Local (.env):**
```env
VITE_API_URL=http://localhost:5006
DATABASE_URL=postgresql://postgres:password@localhost:5432/editionsystem
```

**Production:**
```env
VITE_API_URL=https://your-backend.onrender.com
DATABASE_URL=postgresql://user:pass@host.render.com:5432/database
```

### CORS Configuration
Make sure your backend allows your Namecheap domain:
```typescript
// backend/src/server.ts
cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
})
```

### Image Uploads
- Local: Saves to `backend/uploads/`
- Production: Uploads to Cloudinary (already configured)

---

## ✅ Deployment Checklist

**Before Deploying:**
- [ ] All code committed and pushed to GitHub
- [ ] `.env` files updated with production URLs
- [ ] Frontend built successfully (`npm run build`)
- [ ] Backend builds without errors
- [ ] Database migrations ready

**Backend (Render):**
- [ ] Environment variables set
- [ ] Cloudinary credentials added
- [ ] Database connected
- [ ] Health check endpoint working
- [ ] Latest code deployed

**Frontend (Namecheap):**
- [ ] Production build uploaded
- [ ] `.htaccess` file configured
- [ ] API URL points to Render backend
- [ ] All routes work (no 404s)

**Testing:**
- [ ] Homepage loads
- [ ] API calls work
- [ ] Images display
- [ ] Admin panel accessible
- [ ] Room CRUD operations work
- [ ] Pricing calendar shows correct prices
- [ ] Delete functionality works

---

## 🐛 Common Issues & Solutions

### Issue: "Failed to fetch" errors
**Solution:** 
- Check `VITE_API_URL` in frontend build
- Verify CORS settings on backend
- Ensure backend is running on Render

### Issue: Images not uploading
**Solution:**
- Verify Cloudinary credentials in Render
- Check upload controller logs
- Test Cloudinary connection

### Issue: Room delete not working
**Solution:**
- Ensure cascade delete migration ran
- Check backend logs for errors
- Verify authentication token is valid

### Issue: Pricing not displaying
**Solution:**
- Check if `/api/resort-pricing/set` endpoint exists
- Verify pricing data in database
- Check calendar component is reading correct fields

### Issue: Routes return 404
**Solution:**
- Ensure `.htaccess` is uploaded to Namecheap
- Check file permissions (644 for files, 755 for folders)
- Verify all files from `dist` folder are uploaded

---

## 📞 Quick Commands Reference

```bash
# Build frontend
npm run build

# Build backend
cd backend && npm run build

# Run migrations
npx prisma migrate deploy

# Generate Prisma client
npx prisma generate

# Push schema changes
npx prisma db push

# Check backend health
curl https://your-backend.onrender.com/api/health
```

---

## 🎯 Next Steps After Deployment

1. **Monitor Logs**
   - Render: Check application logs
   - Browser: Check console for errors

2. **Test All Features**
   - User registration/login
   - Room booking flow
   - Admin operations
   - Payment processing

3. **Set Up Monitoring**
   - Render has built-in monitoring
   - Consider adding Sentry for error tracking

4. **Backup Database**
   - Render provides automatic backups
   - Consider manual backups for critical data

---

**🎉 Your MPHO EDITION system is ready for production!**

Need help? Check the logs first, then review this guide.
