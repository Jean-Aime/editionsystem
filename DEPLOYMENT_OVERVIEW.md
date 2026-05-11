# 🌐 YOUR CURRENT DEPLOYMENT SETUP

## 📊 DEPLOYMENT ARCHITECTURE

```
┌─────────────────────────────────────────────────────────────┐
│                    PRODUCTION SETUP                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  🌐 FRONTEND (Namecheap cPanel)                            │
│     • Domain: mpho-editions.com                            │
│     • Hosting: Namecheap Shared Hosting                   │
│     • Location: public_html/                               │
│     • Type: Static React Build (dist/)                     │
│     • SSL: Namecheap AutoSSL                               │
│                                                             │
│  🔗 API URL: https://editionsystem.onrender.com            │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ⚙️  BACKEND (Render.com)                                  │
│     • Service: editionsystem-api                           │
│     • URL: https://editionsystem.onrender.com              │
│     • Runtime: Node.js                                     │
│     • Framework: Express + TypeScript                      │
│     • ORM: Prisma                                          │
│     • Auto-deploy: From GitHub (main branch)               │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  🗄️  DATABASE (Render PostgreSQL)                          │
│     • Service: editionsystem (PostgreSQL)                  │
│     • Host: dpg-d74ij18gjchc73b8644g-a.oregon-postgres... │
│     • Database: editionsystem                              │
│     • User: editionsystem_user                             │
│     • Region: Oregon, USA                                  │
│     • Type: Managed PostgreSQL                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔧 CURRENT CONFIGURATION

### **Frontend (Namecheap)**

**Location:** `public_html/` on Namecheap cPanel

**Environment Variables (.env.production):**
```env
VITE_API_URL=https://editionsystem.onrender.com
VITE_STRIPE_PUBLIC_KEY=pk_live_your_stripe_public_key_here
VITE_APP_NAME=MPHO EDITION
```

**Deployment Process:**
1. Build locally: `npm run build`
2. Upload `dist/` contents to `public_html/` via cPanel File Manager or FTP
3. Ensure `.htaccess` is present for SPA routing

**Files on Namecheap:**
- `public_html/index.html` - Main entry point
- `public_html/assets/` - JS, CSS, images
- `public_html/.htaccess` - SPA routing + CORS

---

### **Backend (Render.com)**

**Service Name:** `editionsystem-api`  
**URL:** `https://editionsystem.onrender.com`  
**Repository:** Connected to your GitHub repo  
**Branch:** `main` (auto-deploys on push)

**Build Configuration (render.yaml):**
```yaml
services:
  - type: web
    name: editionsystem-api
    runtime: node
    rootDir: backend
    buildCommand: npm install && npm run build && npx prisma migrate deploy
    startCommand: npm start
    healthCheckPath: /api/health
```

**Environment Variables on Render:**
```env
NODE_ENV=production
DATABASE_URL=postgresql://editionsystem_user:ZKuTyCXclKgw89gZYQfbN7xzLWKMF61X@dpg-d74ij18gjchc73b8644g-a.oregon-postgres.render.com/editionsystem
JWT_SECRET=(auto-generated secure key)
JWT_EXPIRES_IN=7d
FRONTEND_URL=https://mpho-editions.com
CLOUDINARY_CLOUD_NAME=(your cloudinary name)
CLOUDINARY_API_KEY=(your cloudinary key)
CLOUDINARY_API_SECRET=(your cloudinary secret)
```

**Deployment Process:**
1. Push code to GitHub `main` branch
2. Render auto-detects changes
3. Runs build command
4. Runs migrations
5. Starts server
6. Health check at `/api/health`

---

### **Database (Render PostgreSQL)**

**Service Name:** `editionsystem`  
**Type:** PostgreSQL (Managed)  
**Region:** Oregon, USA

**Connection Details:**
```
Host: dpg-d74ij18gjchc73b8644g-a.oregon-postgres.render.com
Port: 5432
Database: editionsystem
User: editionsystem_user
Password: ZKuTyCXclKgw89gZYQfbN7xzLWKMF61X
```

**Full Connection String:**
```
postgresql://editionsystem_user:ZKuTyCXclKgw89gZYQfbN7xzLWKMF61X@dpg-d74ij18gjchc73b8644g-a.oregon-postgres.render.com/editionsystem
```

**Features:**
- Automatic backups
- High availability
- SSL/TLS encryption
- Managed by Render

---

## 🔄 DEPLOYMENT WORKFLOW

### **Frontend Deployment (Namecheap)**

```bash
# 1. Build frontend
npm run build

# 2. Upload to Namecheap
# - Login to cPanel
# - Go to File Manager
# - Navigate to public_html/
# - Delete old files (except .htaccess)
# - Upload all files from dist/
# - Verify index.html is in root

# 3. Test
# Visit: https://mpho-editions.com
```

### **Backend Deployment (Render)**

```bash
# 1. Commit changes
git add .
git commit -m "Your commit message"
git push origin main

# 2. Render auto-deploys
# - Detects push to main branch
# - Runs build command
# - Runs migrations
# - Starts server

# 3. Monitor deployment
# - Go to Render dashboard
# - Click on editionsystem-api
# - Watch logs

# 4. Test
# Visit: https://editionsystem.onrender.com/api/health
```

---

## 📋 ENVIRONMENT COMPARISON

### **Local Development**
```
Frontend: http://localhost:5173
Backend: http://localhost:5000
Database: postgresql://postgres:BARIHUJE@localhost:5432/editionsystem
```

### **Production**
```
Frontend: https://mpho-editions.com
Backend: https://editionsystem.onrender.com
Database: Render PostgreSQL (Oregon)
```

---

## 🔐 SECURITY SETUP

### **SSL/TLS**
- ✅ Frontend: Namecheap AutoSSL (HTTPS)
- ✅ Backend: Render automatic SSL (HTTPS)
- ✅ Database: SSL/TLS encrypted connection

### **CORS Configuration**
Backend allows requests from:
- `https://mpho-editions.com`
- `https://www.mpho-editions.com`
- `http://localhost:5173` (development)

### **Authentication**
- JWT tokens with 7-day expiration
- Secure password hashing (bcrypt)
- Role-based access control

---

## 📊 MONITORING & LOGS

### **Render Dashboard**
- Real-time logs
- Deployment history
- Resource usage (CPU, Memory)
- Health check status

### **Access Logs:**
1. Go to: https://dashboard.render.com
2. Click: editionsystem-api
3. View: Logs tab

### **Database Monitoring:**
1. Go to: https://dashboard.render.com
2. Click: editionsystem (PostgreSQL)
3. View: Metrics, Connections, Backups

---

## 🔧 COMMON TASKS

### **Update Frontend**
```bash
# 1. Make changes locally
# 2. Test: npm run dev
# 3. Build: npm run build
# 4. Upload dist/ to Namecheap public_html/
```

### **Update Backend**
```bash
# 1. Make changes locally
# 2. Test: cd backend && npm run dev
# 3. Commit: git add . && git commit -m "message"
# 4. Push: git push origin main
# 5. Render auto-deploys
```

### **Database Migrations**
```bash
# 1. Create migration locally
cd backend
npx prisma migrate dev --name migration_name

# 2. Push to GitHub
git add .
git commit -m "Add migration"
git push origin main

# 3. Render runs: npx prisma migrate deploy
```

### **View Production Database**
```bash
# Option 1: Prisma Studio (local connection to production)
cd backend
# Update .env with production DATABASE_URL
npx prisma studio

# Option 2: Render Shell
# In Render dashboard → editionsystem-api → Shell
npx prisma studio
```

---

## 🆘 TROUBLESHOOTING

### **Frontend Issues**

**Problem:** Site not loading
- Check: Files uploaded to public_html/
- Check: .htaccess exists
- Check: index.html in root

**Problem:** API calls failing
- Check: VITE_API_URL in .env.production
- Check: Backend is running on Render
- Check: CORS settings in backend

### **Backend Issues**

**Problem:** Deployment failed
- Check: Render logs for errors
- Check: Environment variables set
- Check: Database connection string

**Problem:** Database connection error
- Check: DATABASE_URL is correct
- Check: PostgreSQL service is running
- Check: Migrations ran successfully

### **Database Issues**

**Problem:** Tables missing
- Run: `npx prisma migrate deploy` in Render shell
- Check: Migration files in prisma/migrations/

**Problem:** Connection timeout
- Check: Database service is running
- Check: Connection string is correct
- Check: SSL mode in connection string

---

## 💰 COSTS

### **Namecheap (Frontend)**
- Shared Hosting: ~$2-5/month
- Domain: ~$10-15/year
- SSL: Free (AutoSSL)

### **Render (Backend + Database)**
- **Free Tier:**
  - Web Service: Free (spins down after 15 min inactivity)
  - PostgreSQL: Free (90 days, then $7/month)
  
- **Paid Tier:**
  - Web Service: $7/month (always on)
  - PostgreSQL: $7/month (persistent)
  
**Total Production Cost:** ~$16-20/month

---

## 🎯 DEPLOYMENT CHECKLIST

### **Before Deploying**
- [ ] Test locally (frontend + backend)
- [ ] Run `npm run build` successfully
- [ ] All environment variables configured
- [ ] Database migrations created
- [ ] Git repository up to date

### **Frontend Deployment**
- [ ] Build: `npm run build`
- [ ] Upload dist/ to Namecheap public_html/
- [ ] Verify .htaccess present
- [ ] Test: https://mpho-editions.com

### **Backend Deployment**
- [ ] Commit changes to Git
- [ ] Push to main branch
- [ ] Monitor Render deployment logs
- [ ] Verify health check passes
- [ ] Test: https://editionsystem.onrender.com/api/health

### **Post-Deployment**
- [ ] Test login functionality
- [ ] Test API endpoints
- [ ] Check database connection
- [ ] Verify images loading (Cloudinary)
- [ ] Test booking flow
- [ ] Check admin dashboard

---

## 📞 QUICK LINKS

**Production URLs:**
- Frontend: https://mpho-editions.com
- Backend API: https://editionsystem.onrender.com
- Health Check: https://editionsystem.onrender.com/api/health

**Dashboards:**
- Render: https://dashboard.render.com
- Namecheap: https://www.namecheap.com/myaccount/
- Cloudinary: https://cloudinary.com/console

**Documentation:**
- Render Docs: https://render.com/docs
- Prisma Docs: https://www.prisma.io/docs

---

## 🎉 SUMMARY

Your system is deployed with:
- ✅ **Frontend** on Namecheap (Static hosting)
- ✅ **Backend** on Render (Node.js service)
- ✅ **Database** on Render (PostgreSQL)
- ✅ **SSL** on both frontend and backend
- ✅ **Auto-deploy** from GitHub to Render
- ✅ **Managed database** with automatic backups

**Status:** Production Ready ✅

---

**Last Updated:** December 2024  
**Deployment Type:** Namecheap + Render  
**Database:** PostgreSQL (Render)  
**Auto-Deploy:** Enabled (GitHub → Render)
