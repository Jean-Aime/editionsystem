# 🚀 START BACKEND SERVER - MANUAL STEPS

## FOLLOW THESE STEPS EXACTLY:

### STEP 1: Open XAMPP Control Panel
1. Find XAMPP in your Start Menu
2. Click to open XAMPP Control Panel
3. Click **START** next to **MySQL**
4. Wait until you see **green** indicator
5. ✅ MySQL is now running

---

### STEP 2: Open Command Prompt / Terminal
1. Press `Windows Key + R`
2. Type: `cmd`
3. Press Enter

---

### STEP 3: Navigate to Backend Folder
```bash
cd c:\xampp\htdocs\editionsystem\backend
```

---

### STEP 4: Start Backend Server
```bash
npm run dev
```

---

### STEP 5: Wait for Success Message

You should see:
```
╔═══════════════════════════════════════════════════════════╗
║   🏨  EDITION HOTEL MANAGEMENT SYSTEM API                ║
║   Server running on: http://localhost:5000               ║
╚═══════════════════════════════════════════════════════════╝
```

✅ **Backend is now running!**

---

### STEP 6: Test Backend (Open New Terminal)

Open browser and visit:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "status": "success",
  "message": "Edition Hotel Management System API is running"
}
```

---

### STEP 7: Start Frontend (New Terminal)

Open **NEW** command prompt:
```bash
cd c:\xampp\htdocs\editionsystem
npm run dev
```

---

### STEP 8: Test Login

Open browser:
```
http://localhost:5173/admin/login
```

Login with:
- Email: `admin@editionsystem.com`
- Password: `admin123`

✅ **Should work without "Cannot connect to server" error!**

---

## ⚠️ IMPORTANT NOTES:

1. **Keep both terminals open** while using the system
2. **Don't close** the terminal running backend
3. **Don't close** the terminal running frontend
4. **MySQL must be running** in XAMPP (green indicator)

---

## 🐛 IF YOU GET ERRORS:

### Error: "Cannot find module"
```bash
cd backend
npm install
npm run dev
```

### Error: "PrismaClient is unable to connect"
- Make sure MySQL is running in XAMPP (green indicator)
- Check database exists: Open phpMyAdmin → should see "editionsystem"

### Error: "Port 5000 is already in use"
```bash
# Find and kill the process
netstat -ano | findstr :5000
# Note the PID number, then:
taskkill /PID <number> /F
# Then start backend again
npm run dev
```

### Error: "Table doesn't exist"
```bash
cd backend
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

---

## 📋 QUICK CHECKLIST:

- [ ] XAMPP MySQL is running (green)
- [ ] Terminal 1: Backend running (`cd backend && npm run dev`)
- [ ] Terminal 2: Frontend running (`npm run dev`)
- [ ] Can access http://localhost:5000/api/health
- [ ] Can access http://localhost:5173
- [ ] Can login without errors

---

## 🎯 EXPECTED RESULT:

When everything is running correctly:
- ✅ No "Cannot connect to server" error
- ✅ Login page loads
- ✅ Can login successfully
- ✅ Redirects to admin dashboard
- ✅ Sidebar shows user info

---

**🎊 Keep both terminals running while using the system!**
