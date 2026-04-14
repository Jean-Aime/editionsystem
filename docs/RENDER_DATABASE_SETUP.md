# 🗄️ Render Database Setup - CRITICAL STEP

## ⚠️ DEPLOYMENT FAILING? READ THIS!

Your deployment is failing because **DATABASE_URL is not set correctly**.

---

## 🎯 Quick Fix (5 minutes)

### Step 1: Create PostgreSQL Database on Render

1. **Go to Render Dashboard**: https://render.com/dashboard
2. **Click "New +"** → Select **"PostgreSQL"**
3. **Configure Database**:
   ```
   Name: editionsystem-db
   Database: editionsystem
   User: editionsystem_user
   Region: Oregon (same as your web service)
   Plan: Free
   ```
4. **Click "Create Database"**
5. **Wait 2-3 minutes** for database to be created

---

### Step 2: Get Database Connection String

After database is created:

1. **Click on your database**: `editionsystem-db`
2. **Scroll down** to "Connections"
3. **Copy the "Internal Database URL"** (NOT External)
   
   It looks like:
   ```
   postgresql://editionsystem_user:LONG_PASSWORD_HERE@dpg-xxxxx-a/editionsystem
   ```

**IMPORTANT**: Use **Internal Database URL** (starts with `postgresql://`)

---

### Step 3: Set DATABASE_URL in Web Service

1. **Go back to Dashboard**
2. **Click your web service**: `editionsystem-backend`
3. **Click "Environment"** (left sidebar)
4. **Find `DATABASE_URL`** in the list
5. **Click "Edit"** or add if missing
6. **Paste the Internal Database URL** from Step 2
7. **Click "Save Changes"**

---

### Step 4: Trigger Redeploy

**Option A: Manual Deploy**
1. Go to your web service
2. Click "Manual Deploy" button (top right)
3. Select branch: `main`
4. Click "Deploy"

**Option B: Wait for Auto-Deploy**
- Render will auto-deploy when you push to GitHub
- Or click "Manual Deploy" to deploy immediately

---

## ✅ Verify Environment Variables

Make sure these are set in Render → Environment:

```
✅ NODE_ENV = production
✅ DATABASE_URL = postgresql://user:pass@host/db (from Step 2)
✅ JWT_SECRET = (auto-generated or set manually)
✅ JWT_EXPIRES_IN = 7d
✅ FRONTEND_URL = https://yourdomain.com
```

Optional (can be empty):
```
STRIPE_SECRET_KEY = (leave empty for now)
STRIPE_PUBLISHABLE_KEY = (leave empty for now)
```

---

## 🔍 Common Mistakes

### ❌ Using External Database URL
**Wrong**: `postgres://user@external-host.com:5432/db`
**Right**: `postgresql://user@internal-host/db` (Internal URL)

### ❌ Missing DATABASE_URL
**Error**: "Can't reach database server"
**Fix**: Set DATABASE_URL in environment variables

### ❌ Wrong Database Region
**Issue**: Slow connections, timeouts
**Fix**: Database and web service should be in same region (Oregon)

### ❌ Using MySQL URL
**Wrong**: Your schema uses MySQL but Render offers PostgreSQL
**Fix**: Update `schema.prisma` to use PostgreSQL

---

## 🔧 Update Prisma Schema for PostgreSQL

**IMPORTANT**: Render's free database is PostgreSQL, not MySQL!

Update `backend/prisma/schema.prisma`:

**Change from**:
```prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}
```

**Change to**:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

---

## 📋 Complete Deployment Checklist

- [ ] PostgreSQL database created on Render
- [ ] Internal Database URL copied
- [ ] DATABASE_URL set in web service environment
- [ ] Prisma schema updated to use PostgreSQL
- [ ] All other environment variables set
- [ ] Manual deploy triggered
- [ ] Deployment logs show success
- [ ] Health endpoint responds: `https://editionsystem.onrender.com/api/health`

---

## 🧪 Test After Deployment

```bash
# Test health endpoint
curl https://editionsystem.onrender.com/api/health

# Expected response:
{
  "status": "success",
  "message": "Edition Hotel Management System API is running",
  "timestamp": "2026-04-01T..."
}
```

---

## 🆘 Still Failing?

Check deployment logs for specific error:

### Error: "Can't reach database server"
→ DATABASE_URL not set or incorrect

### Error: "Invalid connection string"
→ Using wrong URL format (use Internal URL)

### Error: "SSL connection required"
→ Add `?sslmode=require` to DATABASE_URL

### Error: "Database does not exist"
→ Database not created yet, wait 2-3 minutes

---

## 📞 Next Steps After Database Setup

1. **Set DATABASE_URL** (most important!)
2. **Update Prisma schema** to PostgreSQL
3. **Push changes** to GitHub
4. **Trigger manual deploy**
5. **Monitor deployment logs**
6. **Test health endpoint**

---

**The #1 reason deployments fail: Missing or incorrect DATABASE_URL** ⚠️

Set it now and your deployment will succeed!
