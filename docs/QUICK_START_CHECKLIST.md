# ✅ QUICK START CHECKLIST

## 🚀 TO FIX "FAILED TO FETCH" ERROR:

```
┌─────────────────────────────────────────────────────────────┐
│                  START THESE IN ORDER:                       │
└─────────────────────────────────────────────────────────────┘

1️⃣  START MYSQL
    ┌──────────────────────────────────────┐
    │ Open XAMPP Control Panel             │
    │ Click "Start" next to MySQL          │
    │ Wait for GREEN indicator             │
    └──────────────────────────────────────┘

2️⃣  START BACKEND (Terminal 1)
    ┌──────────────────────────────────────┐
    │ Double-click: start-backend.bat      │
    │         OR                           │
    │ cd backend                           │
    │ npm run dev                          │
    │                                      │
    │ Wait for:                            │
    │ "Server running on: localhost:5000"  │
    └──────────────────────────────────────┘

3️⃣  START FRONTEND (Terminal 2)
    ┌──────────────────────────────────────┐
    │ Double-click: start-frontend.bat     │
    │         OR                           │
    │ npm run dev                          │
    │                                      │
    │ Wait for:                            │
    │ "Local: http://localhost:5173"       │
    └──────────────────────────────────────┘

4️⃣  TEST LOGIN
    ┌──────────────────────────────────────┐
    │ Open: http://localhost:5173/admin/login │
    │ Email: admin@editionsystem.com       │
    │ Password: admin123                   │
    │ Click: "Enter Dashboard"             │
    └──────────────────────────────────────┘
```

---

## 🔍 VERIFY BACKEND IS RUNNING

Open browser: **http://localhost:5000/api/health**

**Should see:**
```json
{
  "status": "success",
  "message": "Edition Hotel Management System API is running"
}
```

**If you see this ↑ then backend is working! ✅**

---

## ❌ IF BACKEND WON'T START:

```bash
cd backend
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

---

## 📊 SYSTEM STATUS

| Component | Status | How to Check |
|-----------|--------|--------------|
| MySQL | 🟢 Running | XAMPP shows green |
| Backend | 🟢 Running | http://localhost:5000/api/health |
| Frontend | 🟢 Running | http://localhost:5173 |
| Database | 🟢 Ready | Seeded with admin user |

---

## 🎯 EXPECTED RESULT

When everything is running:

✅ No "Failed to fetch" error  
✅ Login page loads  
✅ Can login with admin credentials  
✅ Redirects to admin dashboard  
✅ Sidebar shows user info  

---

## 🆘 NEED HELP?

Read: **STARTUP_TROUBLESHOOTING.md** for detailed solutions

---

**🎊 Keep both terminals running while using the system!**
