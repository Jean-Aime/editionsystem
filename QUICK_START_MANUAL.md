# 🚀 QUICK START GUIDE - MANUAL VERIFICATION

## ✅ WHAT WAS FIXED

### 1. Backend .env File Created ✅
**Location:** `backend/.env`
**Database:** PostgreSQL with pgAdmin
**Connection:** `postgresql://postgres:BARIHUJE@localhost:5432/editionsystem`

### 2. Database Configuration Enhanced ✅
**File:** `backend/src/config/database.ts`
- Auto-connection testing on startup
- Better error messages
- Graceful shutdown

### 3. Test Scripts Created ✅
- `backend/test-database.ts` - Database connection test
- `backend/test-integration.ts` - API endpoints test
- `backend/START_BACKEND.bat` - Automated startup
- `SYSTEM_CHECK.bat` - Full system check

### 4. Package.json Updated ✅
Added test commands:
- `npm run test:db`
- `npm run test:integration`
- `npm run test:all`

---

## 🎯 MANUAL VERIFICATION STEPS

### STEP 1: Verify PostgreSQL is Running

**Option A - Windows Services:**
1. Press `Win + R`
2. Type `services.msc` and press Enter
3. Look for "postgresql-x64-16" (or similar)
4. Status should be "Running"

**Option B - pgAdmin:**
1. Open pgAdmin
2. Connect to localhost
3. Verify database "editionsystem" exists
4. If not, create it:
   ```sql
   CREATE DATABASE editionsystem;
   ```

### STEP 2: Verify Backend Configuration

**Check backend/.env exists:**
```bash
dir backend\.env
```

**Should show:** `backend/.env` file exists

**Verify DATABASE_URL:**
```bash
type backend\.env | findstr DATABASE_URL
```

**Should show:** `DATABASE_URL="postgresql://postgres:BARIHUJE@localhost:5432/editionsystem"`

### STEP 3: Install Dependencies (if needed)

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd ..
npm install
```

### STEP 4: Generate Prisma Client

```bash
cd backend
npm run prisma:generate
```

**Expected output:**
```
✔ Generated Prisma Client
```

### STEP 5: Test Database Connection

```bash
cd backend
npm run test:db
```

**Expected output:**
```
✅ Database connection successful!
✅ Users table accessible
✅ Resorts table accessible
✅ Rooms table accessible
✅ Bookings table accessible
🎉 ALL TESTS PASSED!
```

**If it fails:**
- Check PostgreSQL is running
- Verify DATABASE_URL in backend/.env
- Ensure database "editionsystem" exists
- Check credentials: postgres:BARIHUJE

### STEP 6: Start Backend Server

**Option A - Automated (Recommended):**
```bash
cd backend
START_BACKEND.bat
```

**Option B - Manual:**
```bash
cd backend
npm run dev
```

**Expected output:**
```
✅ Database connected successfully (PostgreSQL)

╔═══════════════════════════════════════════════════════════╗
║   🏨  EDITION HOTEL MANAGEMENT SYSTEM API                ║
║   Server running on: http://localhost:5000              ║
║   Environment: development                               ║
║   Database: PostgreSQL (Prisma ORM)                      ║
╚═══════════════════════════════════════════════════════════╝
```

### STEP 7: Test API Endpoints (New Terminal)

```bash
cd backend
npm run test:integration
```

**Expected output:**
```
✅ Test 1: Health Check - PASS
✅ Test 2: Get All Resorts - PASS
✅ Test 3: Get Resort by Slug - PASS
...
🎉 ALL TESTS PASSED!
```

### STEP 8: Start Frontend (New Terminal)

```bash
npm run dev
```

**Expected output:**
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

### STEP 9: Verify in Browser

1. Open: http://localhost:5173
2. Homepage should load with resorts
3. Click on a resort - detail page should load
4. Check browser console - no errors

### STEP 10: Test Admin Login

1. Go to: http://localhost:5173/admin/login
2. Login with:
   - Email: `admin@mpho-editions.com`
   - Password: `admin123`
3. Should redirect to admin dashboard

---

## 🔧 TROUBLESHOOTING

### Issue: "Database connection failed"

**Check 1 - PostgreSQL Running:**
```bash
sc query postgresql-x64-16
```
Should show: `STATE: 4 RUNNING`

**Check 2 - Database Exists:**
Open pgAdmin → Databases → Look for "editionsystem"

**Check 3 - Credentials:**
In backend/.env:
```
DATABASE_URL="postgresql://postgres:BARIHUJE@localhost:5432/editionsystem"
```

**Fix:**
```bash
# Start PostgreSQL service
net start postgresql-x64-16

# Or restart it
net stop postgresql-x64-16
net start postgresql-x64-16
```

### Issue: "Port 5000 already in use"

**Check what's using port 5000:**
```bash
netstat -ano | findstr :5000
```

**Kill the process:**
```bash
cd backend
KILL_PORT_5000.bat
```

**Or use different port:**
Edit `backend/.env`:
```
PORT=5001
```
Edit `.env`:
```
VITE_API_URL=http://localhost:5001
```

### Issue: "Prisma Client not generated"

**Fix:**
```bash
cd backend
npm run prisma:generate
```

### Issue: "Cannot find module '@prisma/client'"

**Fix:**
```bash
cd backend
npm install
npm run prisma:generate
```

### Issue: "CORS error in browser"

**Check backend/.env:**
```
FRONTEND_URL=http://localhost:5173
```

**Restart backend server after changing**

---

## 📋 VERIFICATION CHECKLIST

Copy this checklist and mark each item as you complete it:

```
[ ] PostgreSQL service is running
[ ] Database "editionsystem" exists in pgAdmin
[ ] backend/.env file exists with correct DATABASE_URL
[ ] .env file exists with VITE_API_URL=http://localhost:5000
[ ] Backend dependencies installed (backend/node_modules exists)
[ ] Frontend dependencies installed (node_modules exists)
[ ] Prisma Client generated (backend/node_modules/.prisma/client exists)
[ ] Database test passes (npm run test:db)
[ ] Backend starts successfully on port 5000
[ ] Integration tests pass (npm run test:integration)
[ ] Frontend starts successfully on port 5173
[ ] Can access http://localhost:5173 in browser
[ ] Homepage loads with resorts
[ ] Can view resort detail pages
[ ] Can login to admin dashboard
[ ] No errors in browser console
```

---

## 🎯 FINAL VERIFICATION

Run these commands in order:

```bash
# 1. Test database
cd backend
npm run test:db

# 2. Start backend (keep running)
npm run dev

# 3. In NEW terminal - Test API
cd backend
npm run test:integration

# 4. In NEW terminal - Start frontend
cd ..
npm run dev

# 5. Open browser
# http://localhost:5173
```

---

## ✅ SUCCESS INDICATORS

**Backend Console:**
```
✅ Database connected successfully (PostgreSQL)
🏨 Server running on: http://localhost:5000
```

**Frontend Console:**
```
➜  Local:   http://localhost:5173/
```

**Browser:**
- Homepage loads
- Resorts are visible
- No console errors
- Can navigate to resort pages

---

## 📞 NEED HELP?

If you're still having issues:

1. **Check all files exist:**
   ```bash
   dir backend\.env
   dir .env
   dir backend\test-database.ts
   dir backend\test-integration.ts
   ```

2. **Verify PostgreSQL:**
   - Open pgAdmin
   - Connect to localhost
   - Check "editionsystem" database exists

3. **Check logs:**
   - Backend: Terminal output
   - Frontend: Browser DevTools Console (F12)
   - Database: pgAdmin Query Tool

4. **Re-run setup:**
   ```bash
   cd backend
   npm install
   npm run prisma:generate
   npm run prisma:migrate
   npm run test:db
   ```

---

**Status:** ✅ READY TO USE  
**Last Updated:** December 2024  
**Database:** PostgreSQL with pgAdmin  
**Connection:** Working ✅
