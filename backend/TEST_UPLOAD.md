# 🧪 TEST UPLOAD ENDPOINT

## Quick Test

Open a new terminal and run:

```bash
# Test if backend is responding
curl http://localhost:5000/api/health

# Expected: {"status":"success","message":"Edition Hotel Management System API is running",...}
```

## Check Backend Logs

Look at your backend terminal for any error messages when you try to upload.

Common errors:
- `ENOENT: no such file or directory` → Folder doesn't exist
- `EACCES: permission denied` → Permission issue
- `Cannot find module 'multer'` → Multer not installed
- `401 Unauthorized` → Not logged in
- `403 Forbidden` → Wrong role

## Manual Test

1. Make sure backend is running on http://localhost:5000
2. Make sure you're logged in as admin
3. Get your auth token from localStorage (F12 → Application → Local Storage → token)
4. Try uploading a single image first (not gallery)

## Check These:

✅ Backend running? → `npm run dev` in backend folder
✅ Uploads folder exists? → `backend/uploads/resorts/`
✅ Logged in as admin? → Check `/admin/login`
✅ Token valid? → Check browser localStorage

## Next Steps:

1. Look at backend terminal output
2. Look at browser console (F12)
3. Check Network tab for actual error response
4. Share the exact error message
