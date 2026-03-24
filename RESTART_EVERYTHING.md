# 🔄 RESTART BOTH SERVERS

## ✅ WHAT I FIXED

1. **Killed the process blocking port 5000**
2. **Updated .env back to port 5000**
3. **Backend is ready to start fresh**

---

## 🚀 RESTART PROCEDURE

### **Step 1: Start Backend**

```bash
cd backend
npm run dev
```

**Wait for:**
```
Server running on: http://localhost:5000
```

### **Step 2: Restart Frontend**

Frontend should auto-reload when .env changes, but if not:

```bash
# Press Ctrl+C in frontend terminal
# Then:
npm run dev
```

---

## 🧪 TEST CONNECTION

After both servers are running:

1. **Test backend health:**
   - Open browser: `http://localhost:5000/api/health`
   - Should see: `{"status":"success",...}`

2. **Test frontend:**
   - Open: `http://localhost:5173`
   - Should load normally

3. **Test gallery upload:**
   - Go to `/admin/resorts/new`
   - Try uploading gallery images
   - Should work now! ✅

---

## 📋 WHAT TO EXPECT

**Backend terminal:**
```
Server running on: http://localhost:5000
Environment: development
```

**When you upload:**
```
Upload request received
Files: [...]
Upload successful: [...]
```

---

**Start backend now with `npm run dev` in the backend folder!** 🚀
