# 🗄️ Production Database Setup Guide

## ❌ The Problem

Your Vercel deployment shows "Failed to fetch" because:
- **Frontend (Vercel)**: Running in the cloud ✅
- **Backend**: Not deployed yet ❌
- **Database**: Still on `localhost:3306` (your local XAMPP) ❌

**Solution**: Deploy backend + database to Railway (or similar cloud service)

---

## 🚀 OPTION 1: Railway (Recommended - Easiest)

### Step 1: Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Click "Login" → Sign in with GitHub
3. Authorize Railway to access your repositories

### Step 2: Create New Project

1. Click "New Project"
2. Select "Deploy MySQL"
3. Railway creates a MySQL database instantly
4. **Copy the connection details** (you'll need these)

### Step 3: Get Database Connection String

In Railway MySQL service:
1. Click "Variables" tab
2. Copy `DATABASE_URL` - it looks like:
   ```
   mysql://root:password@containers-us-west-123.railway.app:6789/railway
   ```

### Step 4: Deploy Backend to Railway

1. In your Railway project, click "New Service"
2. Select "GitHub Repo"
3. Choose your `editionsystem` repository
4. **Important**: Set "Root Directory" to `backend`

### Step 5: Configure Backend Environment Variables

In Railway backend service → Variables tab, add:

```env
NODE_ENV=production
PORT=5000

# Database URL (Railway provides this automatically, but verify it)
DATABASE_URL=mysql://root:password@containers-us-west-123.railway.app:6789/railway

# JWT Secret (generate a new one!)
JWT_SECRET=your-super-secret-production-jwt-key-change-this-min-32-chars
JWT_EXPIRES_IN=7d

# Frontend URL (your Vercel URL)
FRONTEND_URL=https://your-app-name.vercel.app

# Stripe (optional - use test keys for now)
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

### Step 6: Configure Build Settings

In Railway backend service → Settings:

**Build Command**:
```bash
npm install && npx prisma generate && npm run build
```

**Start Command**:
```bash
npx prisma migrate deploy && npm start
```

**Root Directory**: `backend`

### Step 7: Deploy Backend

1. Railway will automatically deploy
2. Wait for deployment to complete (2-3 minutes)
3. **Copy your backend URL**: `https://your-backend.railway.app`

### Step 8: Run Database Migrations

In Railway backend service:
1. Click "Deployments" tab
2. Click latest deployment
3. Click "View Logs"
4. You should see Prisma migrations running

If migrations didn't run, open Railway terminal:
```bash
npx prisma migrate deploy
```

### Step 9: Update Vercel Environment Variables

1. Go to Vercel → Your Project → Settings → Environment Variables
2. Update `VITE_API_URL`:
   ```
   VITE_API_URL=https://your-backend.railway.app
   ```
3. Click "Save"
4. Redeploy your frontend (Vercel → Deployments → Redeploy)

### Step 10: Update Railway Backend CORS

1. Go to Railway → Backend Service → Variables
2. Update `FRONTEND_URL`:
   ```
   FRONTEND_URL=https://your-app-name.vercel.app
   ```
3. Railway will auto-redeploy

---

## 📊 Migrate Your Local Data to Production

### Option A: Export/Import via SQL

**On your local machine:**

```bash
# Export your local database
cd C:\xampp\mysql\bin
mysql.exe -u root editionsystem > backup.sql

# Edit backup.sql and remove any localhost-specific data if needed
```

**In Railway:**

1. Go to Railway → MySQL service → Connect
2. Use the provided connection command or Railway's web terminal
3. Import your data:
   ```bash
   mysql -h containers-us-west-123.railway.app -u root -p railway < backup.sql
   ```

### Option B: Use Prisma Studio

**Local:**
```bash
cd backend
npx prisma studio
```

**Production (Railway):**
1. Temporarily add Prisma Studio to your backend
2. Access it via Railway's public URL
3. Manually copy important data (users, resorts, rooms)

### Option C: Seed Script (Recommended for Fresh Start)

Create `backend/prisma/seed-production.ts`:

```typescript
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('Admin@123', 10);
  
  const admin = await prisma.user.create({
    data: {
      email: 'admin@mphoedition.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'SUPER_ADMIN',
      isActive: true,
    },
  });

  // Create your resorts
  const resort1 = await prisma.resort.create({
    data: {
      slug: 'mpho-edition-cape-town',
      name: 'Mpho Editions Cape Town',
      location: 'Cape Town, South Africa',
      country: 'South Africa',
      region: 'AFRICA',
      category: 'CITY & NATURE',
      description: 'Nestled between Table Mountain and the sparkling waters...',
      image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99',
      isActive: true,
    },
  });

  // Add more resorts, rooms, etc.
  
  console.log('✅ Production database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

Run in Railway terminal:
```bash
npx ts-node prisma/seed-production.ts
```

---

## 🧪 Test Your Production Setup

### 1. Test Backend API

```bash
curl https://your-backend.railway.app/api/health
```

Should return: `{"status":"ok"}`

### 2. Test Database Connection

```bash
curl https://your-backend.railway.app/api/resorts
```

Should return your resorts data

### 3. Test Frontend

1. Visit `https://your-app-name.vercel.app`
2. Open browser DevTools → Network tab
3. Check API calls are going to Railway (not localhost)
4. Try logging in with admin credentials

---

## 🔧 Troubleshooting

### "Failed to fetch" Error

**Check:**
1. Is backend deployed and running on Railway?
2. Is `VITE_API_URL` in Vercel pointing to Railway backend?
3. Is `FRONTEND_URL` in Railway pointing to Vercel frontend?
4. Are CORS settings correct in `backend/src/server.ts`?

### Database Connection Failed

**Check:**
1. Is `DATABASE_URL` correct in Railway backend variables?
2. Is MySQL service running in Railway?
3. Did Prisma migrations run successfully?

### 500 Internal Server Error

**Check Railway logs:**
1. Go to Railway → Backend Service → Deployments
2. Click latest deployment → View Logs
3. Look for error messages

---

## 💰 Railway Costs

- **Free Tier**: $5 credit/month (enough for testing)
- **Hobby Plan**: $5/month (recommended for production)
- Includes: Backend + MySQL database + 500GB bandwidth

---

## 🔐 Security Checklist

- [ ] Changed default JWT_SECRET
- [ ] Using strong admin password
- [ ] CORS configured correctly
- [ ] Environment variables set (not hardcoded)
- [ ] Database credentials secure
- [ ] HTTPS enabled (automatic on Railway/Vercel)

---

## 📞 Quick Reference

**Your Production URLs:**
- Frontend: `https://your-app-name.vercel.app`
- Backend: `https://your-backend.railway.app`
- Database: `containers-us-west-123.railway.app:6789`

**Admin Login:**
- Email: `admin@mphoedition.com`
- Password: (set during seeding)

---

## ✅ Deployment Checklist

- [ ] Railway account created
- [ ] MySQL database created on Railway
- [ ] Backend deployed to Railway
- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Data migrated/seeded
- [ ] Vercel environment variables updated
- [ ] Frontend redeployed
- [ ] CORS settings updated
- [ ] Tested API endpoints
- [ ] Tested frontend login
- [ ] Verified data loads correctly

---

**🎉 Once complete, your app will be fully functional in production!**
