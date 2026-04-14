# IMAGE UPLOAD TESTING GUIDE

## ✅ SETUP CHECKLIST

### 1. Environment Configuration

**Frontend `.env` file:**
```env
VITE_API_URL=http://localhost:5006
```

**Backend `.env` file (in backend folder):**
```env
DATABASE_URL="postgresql://postgres:BARIHUJE@localhost:5432/editionsystem"
CLOUDINARY_CLOUD_NAME=dtdr6uwnf
CLOUDINARY_API_KEY=84733384...
CLOUDINARY_API_SECRET=your_secret_here
PORT=5006
```

### 2. Start Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Expected Output:**
```
✅ Cloudinary configuration validated
   Cloud Name: dtdr6uwnf
   API Key: 84733384...

🏨  EDITION HOTEL MANAGEMENT SYSTEM API
Server running on: http://localhost:5006
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

**Expected Output:**
```
VITE ready in XXX ms
➜  Local:   http://localhost:5173/
```

---

## 🧪 TEST PROCEDURE

### Test 1: Verify Cloudinary Configuration

**Run in backend folder:**
```bash
node check-cloudinary.js
```

**Expected:**
```
✅ CLOUDINARY IS PROPERLY CONFIGURED!
```

### Test 2: Test Upload Endpoint Directly

**Open browser console on `http://localhost:5173/admin` and run:**

```javascript
// Test upload endpoint
const testUpload = async () => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  
  input.onchange = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('image', file);
    
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch('http://localhost:5006/api/upload/image', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
      
      const data = await response.json();
      console.log('✅ Response:', data);
    } catch (error) {
      console.error('❌ Error:', error);
    }
  };
  
  input.click();
};

testUpload();
```

**Expected Console Output:**
```
📤 Upload service: Starting image upload
   File: test.jpg (123456 bytes, image/jpeg)
   API URL: http://localhost:5006/api/upload/image
   Token: Present
   Response status: 200 OK
✅ Upload successful: { status: 'success', data: { url: 'https://res.cloudinary.com/...' } }
```

### Test 3: Test via Resort Form

1. Go to `http://localhost:5173/admin/resorts/new`
2. Fill in basic info:
   - Name: Test Resort
   - Location: Test Location
   - Country: Test Country
   - Description: Test description
3. Click "Upload Image" button
4. Select an image file (JPG, PNG, etc.)
5. Watch both consoles

**Frontend Console Should Show:**
```
📤 Upload service: Starting image upload
   File: resort-image.jpg (234567 bytes, image/jpeg)
   API URL: http://localhost:5006/api/upload/image
   Token: Present
   Response status: 200 OK
✅ Upload successful: { status: 'success', data: { url: 'https://...' } }
```

**Backend Console Should Show:**
```
📤 Upload route /image hit
   User: admin@example.com
   Content-Type: multipart/form-data; boundary=...
✅ Multer middleware passed, file: resort-image.jpg
📤 Single image upload request received
   File: resort-image.jpg (234567 bytes)
   Cloudinary configured: true
✅ Single image upload successful: https://res.cloudinary.com/...
```

---

## ❌ TROUBLESHOOTING

### Error: "Failed to upload image"

**Check:**
1. Is backend running on port 5006?
2. Is frontend `.env` pointing to `http://localhost:5006`?
3. Did you restart frontend after changing `.env`?
4. Is Cloudinary configured? Run `node check-cloudinary.js`

### Error: "Image upload service is not configured"

**Fix:**
- Backend `.env` is missing Cloudinary credentials
- Add:
  ```env
  CLOUDINARY_CLOUD_NAME=your_cloud_name
  CLOUDINARY_API_KEY=your_api_key
  CLOUDINARY_API_SECRET=your_api_secret
  ```

### Error: "No file uploaded"

**Check:**
- File input has `name="image"` attribute
- FormData is appending with key `'image'`
- File is actually selected

### Error: 401 Unauthorized

**Fix:**
- You're not logged in
- Token is expired
- Login again at `/admin`

### Error: Port already in use

**Fix:**
- Backend will auto-increment to next port (5007, 5008, etc.)
- Update frontend `.env` to match the actual port shown in backend console

---

## 📊 EXPECTED FLOW

```
User clicks upload
    ↓
Frontend: upload.api.ts
    ↓ POST /api/upload/image
Backend: uploadRoutes.ts (auth check)
    ↓
Backend: Multer middleware (file validation)
    ↓
Backend: Cloudinary upload
    ↓
Backend: uploadController.ts (return URL)
    ↓
Frontend: Update form state with URL
    ↓
✅ Image uploaded successfully
```

---

## 🔍 DEBUGGING COMMANDS

**Check if backend is running:**
```bash
curl http://localhost:5006/api/health
```

**Check Cloudinary config:**
```bash
cd backend
node check-cloudinary.js
```

**Check PostgreSQL connection:**
```bash
cd backend
npx prisma studio
```

---

## ✅ SUCCESS CRITERIA

- [ ] Cloudinary diagnostic passes
- [ ] Backend starts without errors
- [ ] Frontend connects to backend
- [ ] Can login to admin panel
- [ ] Upload button appears
- [ ] File selection works
- [ ] Upload completes without errors
- [ ] Image URL appears in form
- [ ] Can save resort with uploaded image
- [ ] Image displays in resort list

---

## 📝 NOTES

- **Local Development:** Use `http://localhost:5006`
- **Production:** Use `https://editionsystem.onrender.com`
- **Database:** PostgreSQL (not MySQL)
- **Image Storage:** Cloudinary
- **Max File Size:** 5MB
- **Allowed Types:** JPG, JPEG, PNG, GIF, WEBP
