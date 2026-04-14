# 🚨 QUICK FIX: Gallery Upload Error

## ❌ ERROR
```
Failed to upload gallery images: Failed to upload images
```

## ✅ SOLUTION

### **Step 1: Install Multer Package**

**Option A - Run Batch File:**
```bash
backend\INSTALL_MULTER.bat
```

**Option B - Manual Install:**
```bash
cd backend
npm install multer @types/multer
```

### **Step 2: Restart Backend**

```bash
cd backend
npm run dev
```

### **Step 3: Test Upload**

1. Go to `/admin/resorts/new`
2. Scroll to **Gallery Images**
3. Click upload area
4. Select multiple images
5. Should upload successfully

---

## 🔍 WHY THIS HAPPENED

The `multer` package (for file uploads) wasn't installed yet. The backend code was created but the package dependency wasn't added to `node_modules`.

---

## ✅ VERIFICATION

After installing multer, you should see:

**In terminal:**
```
+ multer@1.4.5-lts.1
+ @types/multer@1.4.12
```

**Backend should start without errors:**
```
Server running on: http://localhost:5000
```

---

## 🧪 TEST CHECKLIST

After installing:

- [ ] Backend starts without errors
- [ ] Upload single featured image - Works
- [ ] Upload multiple gallery images - Works
- [ ] Images saved to `backend/uploads/resorts/`
- [ ] Images display in preview grid
- [ ] Images appear on public resort page

---

## 🚨 IF STILL NOT WORKING

### **Check 1: Multer Installed?**
```bash
cd backend
npm list multer
```

Should show: `multer@1.4.5-lts.1` or similar

### **Check 2: Backend Running?**
```bash
cd backend
npm run dev
```

Should show no errors

### **Check 3: Authentication?**
Make sure you're logged in as admin:
- Go to `/admin/login`
- Login with admin credentials
- Try upload again

### **Check 4: File Size?**
- Images must be < 5MB each
- Check file sizes before uploading

### **Check 5: File Type?**
- Only JPG, PNG, GIF, WEBP allowed
- Check file extensions

### **Check 6: Browser Console**
Open browser console (F12) and look for detailed error message

---

## 📞 DETAILED ERROR CHECKING

If still failing, check these:

**Backend Terminal:**
- Look for error messages
- Check if route is registered
- Verify multer middleware loaded

**Browser Console (F12):**
- Check Network tab
- Look at `/api/upload/images` request
- Check response status code
- Read error message

**Common Errors:**

| Error | Cause | Solution |
|-------|-------|----------|
| `Cannot find module 'multer'` | Not installed | Run `npm install multer` |
| `401 Unauthorized` | Not logged in | Login as admin |
| `413 Payload Too Large` | File too big | Use smaller images |
| `400 Bad Request` | Wrong file type | Use JPG/PNG/GIF/WEBP |

---

## ✅ QUICK SUMMARY

**Problem:** Multer package not installed
**Solution:** Run `backend\INSTALL_MULTER.bat`
**Then:** Restart backend with `npm run dev`
**Test:** Upload gallery images

That's it! 🎉
