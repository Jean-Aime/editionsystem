# 🚀 STARTUP GUIDE - FIXING "FAILED TO FETCH" ERROR

## ❌ PROBLEM: "Failed to Fetch" Error

This error means the **frontend cannot connect to the backend API**.

---

## ✅ SOLUTION: START THE BACKEND SERVER

### **Option 1: Quick Start (Recommended)**

Open **TWO separate terminals/command prompts**:

#### **Terminal 1: Start Backend**
```bash
# Double-click this file OR run in terminal:
start-backend.bat
```

#### **Terminal 2: Start Frontend**
```bash
# Double-click this file OR run in terminal:
start-frontend.bat
```

---

### **Option 2: Manual Start**

#### **Terminal 1: Backend**
```bash
cd backend
npm run dev
```

**You should see:**
```
╔═══════════════════════════════════════════════════════════╗
║   🏨  EDITION HOTEL MANAGEMENT SYSTEM API                ║
║   Server running on: http://localhost:5000               ║
╚═══════════════════════════════════════════════════════════╝
```

#### **Terminal 2: Frontend**
```bash
npm run dev
```

**You should see:**
```
VITE v8.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

---

## 🧪 VERIFY BACKEND IS RUNNING

### **Test 1: Browser Test**
Open browser and visit: http://localhost:5000/api/health

**Expected response:**
```json
{
  "status": "success",
  "message": "Edition Hotel Management System API is running",
  "timestamp": "2026-01-XX..."
}
```

### **Test 2: Command Line Test**
```bash
curl http://localhost:5000/api/health
```

---

## 🔧 TROUBLESHOOTING

### **Issue 1: Backend Dependencies Not Installed**

**Symptoms:**
- Error: "Cannot find module..."
- Backend won't start

**Solution:**
```bash
cd backend
npm install
npm run prisma:generate
```

---

### **Issue 2: Database Not Set Up**

**Symptoms:**
- Error: "PrismaClient is unable to connect..."
- Error: "Table doesn't exist"

**Solution:**
```bash
cd backend

# 1. Make sure MySQL is running in XAMPP
# 2. Create database
# Open phpMyAdmin: http://localhost/phpmyadmin
# Create database: editionsystem

# 3. Run migrations
npm run prisma:migrate

# 4. Seed database
npm run prisma:seed
```

---

### **Issue 3: Port 5000 Already in Use**

**Symptoms:**
- Error: "Port 5000 is already in use"

**Solution:**

**Option A: Kill the process**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

**Option B: Change port**
Edit `backend/.env`:
```env
PORT=5001
```

Then update `src/services/api.ts`:
```typescript
const API_URL = 'http://localhost:5001/api';
```

---

### **Issue 4: MySQL Not Running**

**Symptoms:**
- Error: "Can't connect to MySQL server"
- Backend crashes on startup

**Solution:**
1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. Wait for green indicator
4. Restart backend

---

### **Issue 5: CORS Error**

**Symptoms:**
- Error: "CORS policy blocked..."
- Frontend can't access backend

**Solution:**
Backend already has CORS configured. Make sure:
1. Backend is running on port 5000
2. Frontend is running on port 5173
3. Both are on localhost

---

## 📋 COMPLETE SETUP CHECKLIST

Before trying to login, verify:

- [ ] MySQL is running in XAMPP (green indicator)
- [ ] Database `editionsystem` exists
- [ ] Backend dependencies installed (`cd backend && npm install`)
- [ ] Prisma client generated (`npm run prisma:generate`)
- [ ] Database migrated (`npm run prisma:migrate`)
- [ ] Database seeded (`npm run prisma:seed`)
- [ ] Backend is running (`npm run dev` in backend folder)
- [ ] Backend health check works (http://localhost:5000/api/health)
- [ ] Frontend is running (`npm run dev` in root folder)
- [ ] Frontend loads (http://localhost:5173)

---

## 🎯 STEP-BY-STEP FIRST TIME SETUP

### **Step 1: Start MySQL**
1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. Wait for green indicator

### **Step 2: Create Database**
1. Open phpMyAdmin: http://localhost/phpmyadmin
2. Click "New" in left sidebar
3. Database name: `editionsystem`
4. Click "Create"

### **Step 3: Setup Backend**
```bash
cd backend
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

### **Step 4: Start Backend**
```bash
npm run dev
```

**Wait for:**
```
Server running on: http://localhost:5000
```

### **Step 5: Test Backend**
Open browser: http://localhost:5000/api/health

**Should see:**
```json
{"status":"success","message":"..."}
```

### **Step 6: Start Frontend**
Open NEW terminal:
```bash
npm run dev
```

### **Step 7: Test Login**
1. Open: http://localhost:5173/admin/login
2. Email: `admin@editionsystem.com`
3. Password: `admin123`
4. Click "Enter Dashboard"
5. ✅ Should redirect to admin dashboard!

---

## 🚨 COMMON ERROR MESSAGES & FIXES

### **"Failed to fetch"**
→ Backend is not running. Start it with `cd backend && npm run dev`

### **"Cannot connect to server"**
→ Backend is not running on port 5000. Check if it started correctly.

### **"Invalid credentials"**
→ Database not seeded. Run `cd backend && npm run prisma:seed`

### **"PrismaClient is unable to connect"**
→ MySQL not running. Start MySQL in XAMPP.

### **"Table 'editionsystem.users' doesn't exist"**
→ Database not migrated. Run `cd backend && npm run prisma:migrate`

### **"Port 5000 is already in use"**
→ Another process is using port 5000. Kill it or change port.

---

## 📊 SYSTEM STATUS CHECK

Run these commands to check system status:

### **Check Backend Status:**
```bash
curl http://localhost:5000/api/health
```

### **Check MySQL Status:**
```bash
mysql -u root -e "SHOW DATABASES LIKE 'editionsystem';"
```

### **Check Prisma Client:**
```bash
cd backend
npm run prisma:studio
```

---

## 🎉 SUCCESS INDICATORS

You'll know everything is working when:

✅ XAMPP shows MySQL with green indicator  
✅ Backend terminal shows "Server running on: http://localhost:5000"  
✅ http://localhost:5000/api/health returns JSON  
✅ Frontend terminal shows "Local: http://localhost:5173"  
✅ Login page loads without errors  
✅ Login with admin credentials works  
✅ Redirects to admin dashboard  
✅ Sidebar shows user info  

---

## 📞 STILL HAVING ISSUES?

### **Check Backend Logs**
Look at the terminal where backend is running. Any errors?

### **Check Browser Console**
1. Press F12
2. Go to Console tab
3. Look for red errors
4. Check Network tab for failed requests

### **Check Database**
```bash
cd backend
npm run prisma:studio
```
Opens: http://localhost:5555
- Check if `users` table has data
- Check if admin user exists

---

## 🔄 RESTART EVERYTHING

If all else fails:

1. **Stop everything** (Ctrl+C in all terminals)
2. **Close all terminals**
3. **Restart MySQL** in XAMPP
4. **Open new terminal 1:**
   ```bash
   cd backend
   npm run dev
   ```
5. **Open new terminal 2:**
   ```bash
   npm run dev
   ```
6. **Try login again**

---

## 📝 QUICK REFERENCE

| Service | URL | Status Check |
|---------|-----|--------------|
| Backend API | http://localhost:5000 | /api/health |
| Frontend | http://localhost:5173 | Open in browser |
| Prisma Studio | http://localhost:5555 | npm run prisma:studio |
| phpMyAdmin | http://localhost/phpmyadmin | Open in browser |

---

**🎊 Once both servers are running, the "Failed to fetch" error will be gone!**
