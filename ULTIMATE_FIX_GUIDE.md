# 🔧 ULTIMATE FIX: "Cannot connect to server" Error

## 🎯 THE ROOT CAUSE

**The backend server is NOT running on port 5000.**

This is why you get "Cannot connect to server" when trying to login.

---

## ✅ THE COMPLETE SOLUTION

### **METHOD 1: Automated (RECOMMENDED)**

**Double-click this file:**
```
START_BACKEND_COMPLETE.bat
```

This script will:
- ✅ Check MySQL is running
- ✅ Check database exists
- ✅ Install dependencies if needed
- ✅ Generate Prisma client
- ✅ Run migrations
- ✅ Seed database
- ✅ Kill any process on port 5000
- ✅ Start the backend server

**Then wait for:**
```
╔═══════════════════════════════════════════════════════════╗
║   Server running on: http://localhost:5000               ║
╚═══════════════════════════════════════════════════════════╝
```

---

### **METHOD 2: Manual (Step-by-Step)**

#### **STEP 1: Start MySQL**
1. Open **XAMPP Control Panel**
2. Click **"Start"** next to **MySQL**
3. Wait for **🟢 GREEN** indicator

#### **STEP 2: Open PowerShell/CMD**
```powershell
# Navigate to backend folder
cd C:\xampp\htdocs\editionsystem\backend

# Install dependencies (if needed)
npm install

# Generate Prisma client
npx prisma generate

# Start the server
npm run dev
```

#### **STEP 3: Wait for Success Message**
You should see:
```
╔═══════════════════════════════════════════════════════════╗
║   🏨  EDITION HOTEL MANAGEMENT SYSTEM API                ║
║   Server running on: http://localhost:5000               ║
╚═══════════════════════════════════════════════════════════╝
```

✅ **Backend is now running!**

#### **STEP 4: Test Backend**
Open browser: **http://localhost:5000/api/health**

Should see:
```json
{
  "status": "success",
  "message": "Edition Hotel Management System API is running"
}
```

#### **STEP 5: Start Frontend (New Terminal)**
```powershell
cd C:\xampp\htdocs\editionsystem
npm run dev
```

#### **STEP 6: Test Login**
1. Open: http://localhost:5173/admin/login
2. Email: `admin@editionsystem.com`
3. Password: `admin123`
4. Click "Enter Dashboard"

✅ **Should work!**

---

## 🐛 COMMON ERRORS & SOLUTIONS

### **Error 1: "Cannot find module"**
```powershell
cd backend
npm install
npm run dev
```

### **Error 2: "PrismaClient is unable to connect"**
**Cause:** MySQL is not running

**Solution:**
1. Open XAMPP
2. Start MySQL
3. Wait for green indicator
4. Restart backend

### **Error 3: "Port 5000 is already in use"**
**Cause:** Another process is using port 5000

**Solution:**
```powershell
# Find the process
netstat -ano | findstr :5000

# Kill it (replace <PID> with actual number)
taskkill /PID <PID> /F

# Start backend again
npm run dev
```

### **Error 4: "Table doesn't exist"**
**Cause:** Database not migrated

**Solution:**
```powershell
cd backend
npx prisma migrate deploy
npx ts-node prisma/seed.ts
npm run dev
```

### **Error 5: "Database 'editionsystem' doesn't exist"**
**Cause:** Database not created

**Solution:**
```powershell
# Open MySQL command line or phpMyAdmin
mysql -u root -e "CREATE DATABASE editionsystem;"

# Then run migrations
cd backend
npx prisma migrate deploy
npx ts-node prisma/seed.ts
npm run dev
```

### **Error 6: TypeScript compilation errors**
**Cause:** TypeScript strict mode

**Solution:**
Already fixed in the code. If you still get errors:
```powershell
cd backend
npm install
npx prisma generate
npm run dev
```

---

## 🧪 VERIFICATION CHECKLIST

Run these tests to verify everything is working:

### **Test 1: MySQL Running**
```powershell
mysql -u root -e "SELECT 1;"
```
✅ Should return: `1`

### **Test 2: Database Exists**
```powershell
mysql -u root -e "USE editionsystem; SHOW TABLES;"
```
✅ Should show list of tables

### **Test 3: Backend Running**
```powershell
curl http://localhost:5000/api/health
```
✅ Should return JSON with "success"

### **Test 4: Port 5000 Listening**
```powershell
netstat -ano | findstr :5000
```
✅ Should show LISTENING on port 5000

### **Test 5: Frontend Can Connect**
Open browser console (F12) and run:
```javascript
fetch('http://localhost:5000/api/health')
  .then(r => r.json())
  .then(console.log)
```
✅ Should log success message

---

## 📊 SYSTEM STATUS CHECK

### **Quick Status Check:**
```powershell
# Check MySQL
sc query MySQL80

# Check port 5000
netstat -ano | findstr :5000

# Test backend
curl http://localhost:5000/api/health
```

### **Expected Results:**
```
MySQL80: RUNNING
Port 5000: LISTENING
Health Check: {"status":"success",...}
```

---

## 🎯 WHAT SHOULD BE RUNNING

```
┌─────────────────────────────────────────┐
│  REQUIRED SERVICES:                     │
├─────────────────────────────────────────┤
│  1. MySQL (XAMPP)          🟢 RUNNING   │
│  2. Backend (Port 5000)    🟢 RUNNING   │
│  3. Frontend (Port 5173)   🟢 RUNNING   │
└─────────────────────────────────────────┘
```

### **How to Check:**

**MySQL:**
- Open XAMPP Control Panel
- Look for green indicator next to MySQL

**Backend:**
- Terminal should show "Server running on: http://localhost:5000"
- Browser: http://localhost:5000/api/health should work

**Frontend:**
- Terminal should show "Local: http://localhost:5173"
- Browser: http://localhost:5173 should load

---

## 🚨 EMERGENCY RESET

If nothing works, do a complete reset:

```powershell
# 1. Stop everything
# Press Ctrl+C in all terminals

# 2. Kill any process on port 5000
netstat -ano | findstr :5000
taskkill /PID <number> /F

# 3. Restart MySQL in XAMPP

# 4. Clean install backend
cd C:\xampp\htdocs\editionsystem\backend
rmdir /s /q node_modules
del package-lock.json
npm install
npx prisma generate
npx prisma migrate deploy
npx ts-node prisma/seed.ts

# 5. Start backend
npm run dev

# 6. In new terminal, start frontend
cd C:\xampp\htdocs\editionsystem
npm run dev
```

---

## 📝 FINAL CHECKLIST

Before trying to login, verify:

- [ ] XAMPP MySQL is running (green indicator)
- [ ] Terminal shows "Server running on: http://localhost:5000"
- [ ] http://localhost:5000/api/health returns JSON
- [ ] No errors in backend terminal
- [ ] Frontend is running on port 5173
- [ ] No CORS errors in browser console

---

## 🎊 SUCCESS INDICATORS

You'll know it's working when:

✅ Backend terminal shows success message  
✅ http://localhost:5000/api/health works  
✅ Login page loads without errors  
✅ No "Cannot connect to server" error  
✅ Can login successfully  
✅ Redirects to admin dashboard  

---

## 📞 STILL NOT WORKING?

### **Check Backend Terminal for Errors:**
Look for red error messages. Common ones:
- "EADDRINUSE" → Port 5000 in use
- "PrismaClient" → Database connection issue
- "Cannot find module" → Run `npm install`
- TypeScript errors → Already fixed

### **Check Browser Console (F12):**
- Network tab → Failed requests?
- Console tab → CORS errors?
- Any red errors?

### **Verify .env File:**
```env
DATABASE_URL="mysql://root:@localhost:3306/editionsystem"
PORT=5000
FRONTEND_URL=http://localhost:5173
```

---

## 🎯 THE BOTTOM LINE

**Your backend MUST be running for login to work.**

**To start it:**
1. Double-click: `START_BACKEND_COMPLETE.bat`
2. Wait for success message
3. Keep terminal open
4. Try login again

**That's it! The error will be gone! 🎉**
