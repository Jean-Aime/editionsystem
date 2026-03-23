# ⚡ QUICK FIX: "Cannot connect to server" Error

## 🎯 THE PROBLEM
The backend server is **NOT RUNNING**. You need to start it!

---

## ✅ THE SOLUTION (3 Simple Steps)

```
┌─────────────────────────────────────────────────────────────┐
│                    STEP 1: START MYSQL                       │
└─────────────────────────────────────────────────────────────┘

1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. Wait for GREEN indicator

   ┌──────────────────────────────┐
   │ Module    Status    Actions  │
   ├──────────────────────────────┤
   │ Apache    Running   [Stop]   │
   │ MySQL     🟢 Running [Stop]  │  ← Should be GREEN
   └──────────────────────────────┘


┌─────────────────────────────────────────────────────────────┐
│              STEP 2: START BACKEND SERVER                    │
└─────────────────────────────────────────────────────────────┘

Open Command Prompt (cmd) and run:

   cd c:\xampp\htdocs\editionsystem\backend
   npm run dev

Wait for this message:
   ╔═══════════════════════════════════════════════════════╗
   ║   Server running on: http://localhost:5000           ║
   ╚═══════════════════════════════════════════════════════╝

✅ Backend is now running!
⚠️  DO NOT CLOSE THIS TERMINAL!


┌─────────────────────────────────────────────────────────────┐
│             STEP 3: START FRONTEND SERVER                    │
└─────────────────────────────────────────────────────────────┘

Open NEW Command Prompt (cmd) and run:

   cd c:\xampp\htdocs\editionsystem
   npm run dev

Wait for this message:
   ➜  Local:   http://localhost:5173/

✅ Frontend is now running!
⚠️  DO NOT CLOSE THIS TERMINAL!
```

---

## 🧪 TEST IT WORKS

### Test 1: Backend Health Check
Open browser: **http://localhost:5000/api/health**

Should see:
```json
{"status":"success","message":"Edition Hotel Management System API is running"}
```

### Test 2: Login
Open browser: **http://localhost:5173/admin/login**

Login with:
- Email: `admin@editionsystem.com`
- Password: `admin123`

✅ **Should work without errors!**

---

## 📊 WHAT YOU SHOULD SEE

```
Terminal 1 (Backend):
┌─────────────────────────────────────────┐
│ c:\xampp\htdocs\editionsystem\backend>  │
│ npm run dev                             │
│                                         │
│ > editionsystem-backend@1.0.0 dev       │
│ > nodemon src/server.ts                 │
│                                         │
│ [nodemon] starting `ts-node src/...`   │
│ ╔═══════════════════════════════════╗  │
│ ║ Server running on: localhost:5000 ║  │
│ ╚═══════════════════════════════════╝  │
└─────────────────────────────────────────┘
⚠️  KEEP THIS OPEN!

Terminal 2 (Frontend):
┌─────────────────────────────────────────┐
│ c:\xampp\htdocs\editionsystem>          │
│ npm run dev                             │
│                                         │
│ VITE v8.x.x  ready in xxx ms           │
│                                         │
│ ➜  Local:   http://localhost:5173/     │
│ ➜  Network: use --host to expose       │
└─────────────────────────────────────────┘
⚠️  KEEP THIS OPEN!
```

---

## 🚨 COMMON ERRORS & FIXES

### ❌ "Cannot find module"
```bash
cd backend
npm install
npm run dev
```

### ❌ "PrismaClient is unable to connect"
→ MySQL is not running. Start it in XAMPP!

### ❌ "Port 5000 is already in use"
```bash
netstat -ano | findstr :5000
taskkill /PID <number> /F
npm run dev
```

### ❌ "Table doesn't exist"
```bash
cd backend
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

---

## ✅ SUCCESS CHECKLIST

- [ ] XAMPP shows MySQL with 🟢 green indicator
- [ ] Terminal 1 shows "Server running on: localhost:5000"
- [ ] Terminal 2 shows "Local: http://localhost:5173"
- [ ] http://localhost:5000/api/health returns JSON
- [ ] Login page loads without errors
- [ ] Can login successfully

---

## 🎯 REMEMBER:

1. **Start MySQL first** (XAMPP)
2. **Start Backend second** (Terminal 1)
3. **Start Frontend third** (Terminal 2)
4. **Keep both terminals open** while using the system

---

## 📞 STILL NOT WORKING?

### Check MySQL:
- Open XAMPP
- Is MySQL showing green?
- If not, click Start

### Check Backend Terminal:
- Does it show "Server running"?
- Any red errors?
- If errors, run: `cd backend && npm install && npm run dev`

### Check Browser Console:
- Press F12
- Go to Console tab
- Any red errors?

---

## 🎊 ONCE BOTH SERVERS ARE RUNNING:

✅ No more "Cannot connect to server" error  
✅ Login works perfectly  
✅ All features work  
✅ Real data from database  

**Just keep both terminals running!**

---

## 🔄 TO RESTART EVERYTHING:

1. Press `Ctrl+C` in both terminals
2. Close both terminals
3. Follow the 3 steps again from the top

---

**Need more help? Read: START_BACKEND_MANUAL.md**
