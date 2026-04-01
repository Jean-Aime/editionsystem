# 🔗 Render Backend + Namecheap Frontend Connection Guide

## 📊 Current Configuration Review

### ✅ Backend (Render) - CORS Configuration
**File**: `backend/src/server.ts`

```typescript
const allowedOrigins = [
  'http://localhost:5173',           // Local development
  'https://mpho-editions.com',       // Production domain
  'https://www.mpho-editions.com',   // Production with www
  process.env.FRONTEND_URL           // Dynamic from env variable
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);  // Allow no-origin requests
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,  // Important for cookies/auth
}));
```

**Status**: ✅ Properly configured for production

---

### ✅ Frontend (Namecheap) - API Configuration
**File**: `.env.production`

```env
VITE_API_URL=https://editionsystem.onrender.com
VITE_STRIPE_PUBLIC_KEY=pk_live_your_stripe_public_key_here
VITE_APP_NAME=MPHO EDITION
```

**Status**: ⚠️ Needs update with actual Render URL

---

## 🔧 Step-by-Step Connection Setup

### **STEP 1: Deploy Backend to Render**

1. **Create Render Account & Database**
   ```
   1. Go to https://render.com
   2. Sign up with GitHub
   3. Create PostgreSQL database:
      - Name: editionsystem-db
      - Plan: Free
      - Copy Internal Database URL
   ```

2. **Deploy Backend Service**
   ```
   Service Settings:
   - Name: editionsystem-backend
   - Environment: Node
   - Region: Oregon (or closest to your users)
   - Branch: main
   - Root Directory: backend
   - Build Command: npm install && npx prisma generate && npm run build
   - Start Command: npm start
   ```

3. **Set Environment Variables in Render Dashboard**
   ```
   NODE_ENV=production
   PORT=10000
   DATABASE_URL=<paste-from-database-internal-url>
   JWT_SECRET=<generate-64-char-random-string>
   JWT_EXPIRES_IN=7d
   FRONTEND_URL=https://yourdomain.com
   STRIPE_SECRET_KEY=sk_live_your_key
   STRIPE_PUBLISHABLE_KEY=pk_live_your_key
   ```

   **Generate JWT Secret:**
   ```bash
   # Option 1: OpenSSL
   openssl rand -base64 64
   
   # Option 2: Node.js
   node -e "console.log(require('crypto').randomBytes(64).toString('base64'))"
   
   # Option 3: Online generator
   # https://www.grc.com/passwords.htm
   ```

4. **Get Your Backend URL**
   - After deployment, Render provides a URL like:
   - `https://editionsystem-backend.onrender.com`
   - Or custom: `https://api.yourdomain.com` (if you set up custom domain)

5. **Test Backend Health**
   ```bash
   curl https://editionsystem-backend.onrender.com/api/health
   ```
   
   Expected response:
   ```json
   {
     "status": "success",
     "message": "Edition Hotel Management System API is running",
     "timestamp": "2026-04-01T..."
   }
   ```

---

### **STEP 2: Update Frontend Configuration**

1. **Update `.env.production` with Render URL**
   ```env
   VITE_API_URL=https://editionsystem-backend.onrender.com
   VITE_STRIPE_PUBLIC_KEY=pk_live_your_actual_stripe_key
   VITE_APP_NAME=MPHO EDITION
   ```

2. **Update Render Environment Variable**
   - Go back to Render dashboard
   - Update `FRONTEND_URL` to match your Namecheap domain:
   ```
   FRONTEND_URL=https://yourdomain.com
   ```
   - This ensures CORS allows your frontend domain

3. **Build Frontend for Production**
   ```bash
   # In project root
   npm run build
   ```

4. **Verify Build Output**
   - Check `dist` folder created
   - Verify `dist/index.html` exists
   - Check `dist/assets` folder has compiled JS/CSS

---

### **STEP 3: Deploy Frontend to Namecheap**

1. **Upload Files via cPanel**
   ```
   1. Login to Namecheap cPanel
   2. File Manager → public_html
   3. Delete existing files (backup first if needed)
   4. Upload ALL files from dist folder
   5. Upload .htaccess file (already created in project root)
   ```

2. **Verify .htaccess is Present**
   - File: `public_html/.htaccess`
   - This file enables React Router to work properly
   - Already created with proper configuration

3. **Set Correct Permissions**
   ```
   Files: 644
   Folders: 755
   ```

---

### **STEP 4: Test Connection**

#### **Test 1: Backend Health Check**
```bash
curl https://editionsystem-backend.onrender.com/api/health
```

#### **Test 2: Backend CORS**
```bash
curl -H "Origin: https://yourdomain.com" \
     -H "Access-Control-Request-Method: POST" \
     -H "Access-Control-Request-Headers: Content-Type" \
     -X OPTIONS \
     https://editionsystem-backend.onrender.com/api/auth/login
```

Should return CORS headers allowing your domain.

#### **Test 3: Frontend Loads**
1. Visit `https://yourdomain.com`
2. Open browser DevTools (F12)
3. Check Console for errors
4. Check Network tab for API calls

#### **Test 4: Login Flow**
1. Go to `/admin/login`
2. Try to login with test credentials
3. Check Network tab:
   - Request to `https://editionsystem-backend.onrender.com/api/auth/login`
   - Should return 200 with token
   - No CORS errors

#### **Test 5: Admin Panel**
1. After login, access admin panel
2. Try to fetch data (resorts, dining, etc.)
3. Verify API calls succeed
4. Check data displays correctly

---

## 🐛 Troubleshooting Common Issues

### **Issue 1: CORS Error**

**Error in Browser Console:**
```
Access to fetch at 'https://backend.onrender.com/api/...' from origin 
'https://yourdomain.com' has been blocked by CORS policy
```

**Solution:**
1. Check Render environment variable `FRONTEND_URL` matches your domain exactly
2. Verify domain includes/excludes `www` correctly
3. Update `backend/src/server.ts` allowedOrigins array if needed
4. Redeploy backend after changes

**Quick Fix:**
```typescript
// In backend/src/server.ts, temporarily add:
const allowedOrigins = [
  'http://localhost:5173',
  'https://mpho-editions.com',
  'https://www.mpho-editions.com',
  'https://yourdomain.com',        // Add your actual domain
  'https://www.yourdomain.com',    // Add with www too
  process.env.FRONTEND_URL
].filter(Boolean);
```

---

### **Issue 2: API Calls Return 404**

**Error:**
```
GET https://yourdomain.com/api/resorts 404 Not Found
```

**Problem:** Frontend is calling wrong URL (missing backend domain)

**Solution:**
1. Verify `.env.production` has correct `VITE_API_URL`
2. Rebuild frontend: `npm run build`
3. Re-upload to Namecheap
4. Clear browser cache

**Verify Environment Variable is Used:**
```bash
# Check built files
grep -r "localhost:5000" dist/
# Should return nothing - all should use Render URL
```

---

### **Issue 3: 404 on Page Refresh**

**Error:** Refreshing any page except homepage shows 404

**Problem:** `.htaccess` not uploaded or not working

**Solution:**
1. Verify `.htaccess` exists in `public_html`
2. Check file contents match the template
3. Verify Apache `mod_rewrite` is enabled (ask Namecheap support)
4. Check file permissions: 644

---

### **Issue 4: Backend Sleeps (Free Tier)**

**Problem:** Render free tier sleeps after 15 minutes of inactivity

**Symptoms:**
- First request takes 30-60 seconds
- Subsequent requests are fast

**Solutions:**

**Option A: Keep-Alive Service (Free)**
```javascript
// Create a simple cron job or use external service
// https://uptimerobot.com (free monitoring)
// Ping: https://editionsystem-backend.onrender.com/api/health
// Every 10 minutes
```

**Option B: Upgrade to Paid Plan**
- Render Starter: $7/month
- Always on, no sleep

**Option C: Accept the Sleep**
- Inform users first load may be slow
- Show loading indicator

---

### **Issue 5: Authentication Not Persisting**

**Problem:** User logs in but gets logged out on refresh

**Causes:**
1. JWT token not being saved to localStorage
2. CORS credentials not enabled
3. Token expiring too quickly

**Solution:**
1. Verify `credentials: true` in CORS config
2. Check localStorage in DevTools → Application tab
3. Verify token is being sent in Authorization header
4. Check JWT_EXPIRES_IN is set (7d recommended)

---

### **Issue 6: Database Connection Fails**

**Error in Render Logs:**
```
Error: P1001: Can't reach database server
```

**Solutions:**
1. Verify `DATABASE_URL` is correct in Render env vars
2. Use **Internal Database URL** (not external)
3. Check database is running in Render dashboard
4. Verify Prisma migrations ran: Check Render deploy logs

**Force Migration:**
```bash
# In Render dashboard, add to Build Command:
npm install && npx prisma generate && npx prisma migrate deploy && npm run build
```

---

## 📋 Connection Checklist

### Backend (Render)
- [ ] Database created and running
- [ ] Backend service deployed successfully
- [ ] Environment variables set correctly
- [ ] `FRONTEND_URL` matches Namecheap domain
- [ ] Health endpoint responds: `/api/health`
- [ ] Prisma migrations applied
- [ ] CORS configured for production domain

### Frontend (Namecheap)
- [ ] `.env.production` updated with Render URL
- [ ] Build completed successfully (`npm run build`)
- [ ] All `dist` files uploaded to `public_html`
- [ ] `.htaccess` uploaded and configured
- [ ] File permissions correct (644/755)
- [ ] Domain DNS pointing to Namecheap
- [ ] SSL certificate active (https)

### Testing
- [ ] Backend health check passes
- [ ] Frontend loads without errors
- [ ] Login works end-to-end
- [ ] Admin panel accessible
- [ ] CRUD operations work
- [ ] Data persists after refresh
- [ ] No CORS errors in console
- [ ] All routes accessible
- [ ] Mobile responsive

---

## 🔐 Security Checklist

- [ ] JWT_SECRET is strong (64+ characters)
- [ ] Database credentials not in code
- [ ] API keys in environment variables only
- [ ] CORS restricted to specific domains
- [ ] HTTPS enabled on both frontend and backend
- [ ] `.env` files in `.gitignore`
- [ ] No sensitive data in client-side code
- [ ] Rate limiting considered (optional)

---

## 📊 Monitoring Setup

### Render Dashboard
1. **Logs**: View real-time backend logs
2. **Metrics**: Monitor CPU, memory, requests
3. **Alerts**: Set up email notifications
4. **Health Checks**: Automatic monitoring

### Browser DevTools
1. **Console**: Check for JavaScript errors
2. **Network**: Monitor API calls and responses
3. **Application**: Verify localStorage/cookies
4. **Performance**: Check load times

### External Monitoring (Optional)
- **UptimeRobot**: Free uptime monitoring
- **Sentry**: Error tracking
- **Google Analytics**: User analytics

---

## 🚀 Quick Deployment Commands

### Backend (Render)
```bash
# Render auto-deploys from GitHub
# Just push to main branch:
git add .
git commit -m "Deploy to production"
git push origin main
```

### Frontend (Namecheap)
```bash
# Build
npm run build

# Upload via FTP or cPanel File Manager
# Or use this script (create deploy.sh):
#!/bin/bash
npm run build
scp -r dist/* user@server:/public_html/
```

---

## 📞 Support Resources

- **Render Docs**: https://render.com/docs
- **Render Community**: https://community.render.com
- **Namecheap Support**: https://www.namecheap.com/support/
- **Prisma Docs**: https://www.prisma.io/docs
- **CORS Guide**: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS

---

## ✅ Final Verification Script

Create this file to test connection: `test-connection.html`

```html
<!DOCTYPE html>
<html>
<head>
    <title>API Connection Test</title>
</head>
<body>
    <h1>Testing Backend Connection</h1>
    <div id="result"></div>
    
    <script>
        const API_URL = 'https://editionsystem-backend.onrender.com';
        const resultDiv = document.getElementById('result');
        
        async function testConnection() {
            try {
                // Test 1: Health Check
                resultDiv.innerHTML += '<p>Testing health endpoint...</p>';
                const healthRes = await fetch(`${API_URL}/api/health`);
                const healthData = await healthRes.json();
                resultDiv.innerHTML += `<p>✅ Health: ${healthData.message}</p>`;
                
                // Test 2: Resorts Endpoint
                resultDiv.innerHTML += '<p>Testing resorts endpoint...</p>';
                const resortsRes = await fetch(`${API_URL}/api/resorts`);
                const resortsData = await resortsRes.json();
                resultDiv.innerHTML += `<p>✅ Resorts: ${resortsData.length || 0} found</p>`;
                
                resultDiv.innerHTML += '<h2>✅ All tests passed!</h2>';
            } catch (error) {
                resultDiv.innerHTML += `<p>❌ Error: ${error.message}</p>`;
            }
        }
        
        testConnection();
    </script>
</body>
</html>
```

Upload this to your Namecheap hosting and visit it to test the connection.

---

**Last Updated**: April 1, 2026
**Status**: Ready for Production Deployment
**Estimated Setup Time**: 30-45 minutes
