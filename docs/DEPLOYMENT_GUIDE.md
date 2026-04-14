# 🚀 Vercel Deployment Guide - MPHO EDITION System

## 📋 Overview

This guide will help you deploy your hotel management system to production:
- **Frontend**: Vercel (React + Vite)
- **Backend**: Railway or Render (Node.js + Express + MySQL)
- **Database**: Railway MySQL or PlanetScale

---

## 🎯 Deployment Strategy

### Option 1: Vercel (Frontend) + Railway (Backend + Database)
**Recommended** - Everything in one place, easy setup

### Option 2: Vercel (Frontend) + Render (Backend) + PlanetScale (Database)
Alternative option with free tiers

---

## 📦 STEP 1: Prepare Your Project

### 1.1 Test Local Build

```bash
# Test frontend build
npm run build

# Test backend build
cd backend
npm run build
```

### 1.2 Create .gitignore (if not exists)

Make sure these are ignored:
```
node_modules/
dist/
.env
.env.local
backend/.env
backend/dist/
backend/node_modules/
```

### 1.3 Commit Your Code

```bash
git add .
git commit -m "Prepare for deployment"
git push origin main
```

---

## 🌐 STEP 2: Deploy Backend to Railway

### 2.1 Create Railway Account
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project"

### 2.2 Deploy Backend + Database

1. **Select "Deploy MySQL"**
   - Railway will create a MySQL database
   - Note the connection details

2. **Add Backend Service**
   - Click "New Service" → "GitHub Repo"
   - Select your repository
   - Set root directory to `backend`

3. **Configure Environment Variables**

In Railway, add these variables:

```env
NODE_ENV=production
PORT=5000

# Database (Railway will provide this)
DATABASE_URL=mysql://user:password@host:port/database

# JWT
JWT_SECRET=your-super-secret-production-jwt-key-min-32-chars
JWT_EXPIRES_IN=7d

# Frontend URL (will be your Vercel URL)
FRONTEND_URL=https://your-app.vercel.app

# Stripe (optional)
STRIPE_SECRET_KEY=sk_live_your_key
STRIPE_PUBLISHABLE_KEY=pk_live_your_key
```

4. **Configure Build Settings**

In Railway settings:
- **Build Command**: `npm install && npx prisma generate && npm run build`
- **Start Command**: `npx prisma migrate deploy && npm start`
- **Root Directory**: `backend`

5. **Deploy**
   - Railway will auto-deploy
   - Copy your backend URL (e.g., `https://your-backend.railway.app`)

### 2.3 Run Database Migrations

In Railway backend service terminal:
```bash
npx prisma migrate deploy
```

---

## 🎨 STEP 3: Deploy Frontend to Vercel

### 3.1 Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "Add New Project"

### 3.2 Import Your Repository

1. Select your GitHub repository
2. Vercel will auto-detect Vite

### 3.3 Configure Build Settings

**Framework Preset**: Vite
**Root Directory**: `./` (leave empty)
**Build Command**: `npm run build`
**Output Directory**: `dist`

### 3.4 Add Environment Variables

In Vercel project settings → Environment Variables:

```env
VITE_API_URL=https://your-backend.railway.app
VITE_STRIPE_PUBLIC_KEY=pk_live_your_key
VITE_APP_NAME=MPHO EDITION
```

### 3.5 Deploy

1. Click "Deploy"
2. Wait for build to complete
3. Copy your frontend URL (e.g., `https://your-app.vercel.app`)

### 3.6 Update Backend CORS

Go back to Railway and update `FRONTEND_URL`:
```env
FRONTEND_URL=https://your-app.vercel.app
```

---

## ✅ STEP 4: Verify Deployment

### 4.1 Test Backend API

```bash
curl https://your-backend.railway.app/api/health
```

Should return: `{"status":"ok"}`

### 4.2 Test Frontend

1. Visit `https://your-app.vercel.app`
2. Try to login with admin credentials
3. Check if data loads correctly

### 4.3 Check Database Connection

1. Go to Railway → MySQL service
2. Click "Connect" to verify connection
3. Check if tables exist

---

## 🔧 STEP 5: Post-Deployment Setup

### 5.1 Create Admin User

SSH into Railway backend or use Prisma Studio:

```bash
# In Railway backend terminal
npx prisma studio
```

Create admin user with:
- Email: `admin@mphoedition.com`
- Password: (hashed with bcrypt)
- Role: `SUPER_ADMIN`

### 5.2 Upload Images

Since Railway doesn't have persistent storage, you have two options:

**Option A: Use Cloudinary (Recommended)**
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Add to Railway environment:
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

**Option B: Use AWS S3**
1. Create S3 bucket
2. Add credentials to Railway

### 5.3 Set Up Custom Domain (Optional)

**Vercel:**
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records

**Railway:**
1. Go to Service Settings → Networking
2. Add custom domain
3. Update DNS records

---

## 🐛 Troubleshooting

### Build Fails on Vercel

**Error**: `Module not found`
- Check `package.json` dependencies
- Run `npm install` locally first

**Error**: `TypeScript errors`
- Fix TypeScript errors locally
- Run `npm run build` to test

### Backend Not Connecting

**Error**: `CORS error`
- Check `FRONTEND_URL` in Railway
- Verify CORS settings in `backend/src/server.ts`

**Error**: `Database connection failed`
- Check `DATABASE_URL` in Railway
- Verify MySQL service is running

### Images Not Loading

- Check if image URLs are absolute (not relative)
- Verify upload directory exists
- Consider using Cloudinary/S3

---

## 📊 Monitoring

### Railway Dashboard
- View logs
- Monitor CPU/Memory usage
- Check deployment status

### Vercel Dashboard
- View build logs
- Monitor performance
- Check analytics

---

## 💰 Costs

### Railway
- **Free Tier**: $5 credit/month
- **Hobby Plan**: $5/month
- **Pro Plan**: $20/month

### Vercel
- **Hobby**: Free (personal projects)
- **Pro**: $20/month (commercial)

### Database
- **Railway MySQL**: Included in plan
- **PlanetScale**: Free tier available

---

## 🔐 Security Checklist

- [ ] Change all default passwords
- [ ] Use strong JWT_SECRET (min 32 chars)
- [ ] Enable HTTPS (automatic on Vercel/Railway)
- [ ] Set up environment variables (never commit .env)
- [ ] Configure CORS properly
- [ ] Use production Stripe keys
- [ ] Set up database backups
- [ ] Enable rate limiting
- [ ] Review security headers

---

## 🚀 Quick Deploy Commands

```bash
# 1. Build and test locally
npm run build
cd backend && npm run build

# 2. Commit changes
git add .
git commit -m "Production ready"
git push origin main

# 3. Deploy will happen automatically on:
# - Vercel (when you push to main)
# - Railway (when you push to main)
```

---

## 📞 Support

If you encounter issues:
1. Check Railway/Vercel logs
2. Review this guide
3. Check environment variables
4. Verify database connection

---

## ✨ Next Steps After Deployment

1. **Set up monitoring** (Sentry, LogRocket)
2. **Configure backups** (Railway auto-backups)
3. **Add analytics** (Google Analytics, Plausible)
4. **Set up email** (SendGrid, Mailgun)
5. **Enable payments** (Stripe production mode)
6. **Add CDN** (Cloudflare)
7. **Set up CI/CD** (GitHub Actions)

---

**🎉 Congratulations! Your MPHO EDITION system is now live!**
