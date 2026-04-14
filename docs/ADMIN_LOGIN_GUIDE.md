# 🔐 ADMIN LOGIN SYSTEM - TESTING GUIDE

## ✅ WHAT WAS IMPLEMENTED

### 1. **API Service Layer** (`src/services/api.ts`)
- Complete API client for backend communication
- Handles authentication, resorts, bookings, payments
- Automatic token management
- Error handling

### 2. **Authentication Context** (`src/contexts/AuthContext.tsx`)
- Global authentication state management
- Login/logout functionality
- Token persistence (localStorage)
- Auto-load user on app start
- Token validation

### 3. **Protected Routes** (`src/components/ProtectedRoute.tsx`)
- Route protection middleware
- Role-based access control
- Automatic redirect to login
- Loading states

### 4. **Updated Admin Login** (`src/pages/admin/AdminLogin.tsx`)
- Real backend authentication
- Error handling
- Loading states
- Demo credentials display
- Auto-redirect after login

### 5. **Updated Admin Sidebar** (`src/components/admin/AdminSidebar.tsx`)
- User info display
- Functional logout button
- Role display

### 6. **Updated App.tsx**
- Wrapped with AuthProvider
- All admin routes protected
- Role-based access control

---

## 🚀 HOW TO TEST

### Step 1: Make Sure Backend is Running

```bash
# Terminal 1: Start Backend
cd backend
npm run dev

# Should see:
# Server running on: http://localhost:5000
```

### Step 2: Start Frontend

```bash
# Terminal 2: Start Frontend
npm run dev

# Should see:
# Local: http://localhost:5173
```

### Step 3: Test Admin Login

1. **Open browser:** http://localhost:5173/admin/login

2. **Use demo credentials:**
   - Email: `admin@editionsystem.com`
   - Password: `admin123`

3. **Click "Enter Dashboard"**

4. **You should be redirected to:** http://localhost:5173/admin

5. **Check sidebar** - You should see:
   - Your name: "System Administrator"
   - Your role: "SUPER ADMIN"

---

## 🧪 TEST SCENARIOS

### ✅ Test 1: Successful Login
```
1. Go to /admin/login
2. Enter: admin@editionsystem.com / admin123
3. Click "Enter Dashboard"
4. Should redirect to /admin
5. Should see admin dashboard
```

### ✅ Test 2: Invalid Credentials
```
1. Go to /admin/login
2. Enter: wrong@email.com / wrongpass
3. Click "Enter Dashboard"
4. Should see error message: "Invalid email or password"
```

### ✅ Test 3: Protected Route Access
```
1. Open browser in incognito mode
2. Go directly to: http://localhost:5173/admin
3. Should redirect to /admin/login
4. After login, should redirect back to /admin
```

### ✅ Test 4: Logout
```
1. Login to admin panel
2. Click "Sign Out" in sidebar
3. Should redirect to /admin/login
4. Try accessing /admin again
5. Should redirect to login (not authenticated)
```

### ✅ Test 5: Token Persistence
```
1. Login to admin panel
2. Refresh the page (F5)
3. Should remain logged in
4. Should not redirect to login
```

### ✅ Test 6: Guest User Login
```
1. Go to /admin/login
2. Enter: guest@example.com / guest123
3. Click "Enter Dashboard"
4. Should see error: "Access Denied" (guests can't access admin)
```

---

## 🔑 AVAILABLE CREDENTIALS

### Admin Account (Full Access)
- **Email:** admin@editionsystem.com
- **Password:** admin123
- **Role:** SUPER_ADMIN
- **Access:** All admin pages

### Guest Account (No Admin Access)
- **Email:** guest@example.com
- **Password:** guest123
- **Role:** GUEST
- **Access:** Public pages only (will be denied admin access)

---

## 🎯 ROLE-BASED ACCESS

### Admin Routes Protection:

| Route | Allowed Roles |
|-------|---------------|
| `/admin` | SUPER_ADMIN, ADMIN, MANAGER |
| `/admin/resorts` | SUPER_ADMIN, ADMIN, MANAGER |
| `/admin/resorts/new` | SUPER_ADMIN, ADMIN |
| `/admin/bookings` | SUPER_ADMIN, ADMIN, MANAGER, FRONT_DESK |
| `/admin/journal` | SUPER_ADMIN, ADMIN, MANAGER |
| `/admin/settings` | SUPER_ADMIN, ADMIN |

---

## 🔍 DEBUGGING

### Check if Backend is Running:
```bash
curl http://localhost:5000/api/health
```

Should return:
```json
{
  "status": "success",
  "message": "Edition Hotel Management System API is running"
}
```

### Check Browser Console:
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for any errors
4. Check Network tab for API calls

### Check LocalStorage:
1. Open browser DevTools (F12)
2. Go to Application tab
3. Click "Local Storage" → "http://localhost:5173"
4. Should see:
   - `token`: JWT token string
   - `user`: User object JSON

### Common Issues:

**Issue: "Failed to fetch"**
- Solution: Make sure backend is running on port 5000

**Issue: "Invalid credentials"**
- Solution: Check you're using correct email/password
- Verify database is seeded: `cd backend && npm run prisma:seed`

**Issue: "Access Denied"**
- Solution: You're logged in as GUEST, use admin credentials

**Issue: Stuck on loading**
- Solution: Check browser console for errors
- Verify backend is responding: `curl http://localhost:5000/api/health`

---

## 📊 WHAT HAPPENS BEHIND THE SCENES

### Login Flow:
```
1. User enters email/password
   ↓
2. Frontend sends POST to /api/auth/login
   ↓
3. Backend verifies credentials
   ↓
4. Backend generates JWT token
   ↓
5. Frontend receives token + user data
   ↓
6. Token saved to localStorage
   ↓
7. User state updated in AuthContext
   ↓
8. Redirect to admin dashboard
```

### Protected Route Flow:
```
1. User tries to access /admin
   ↓
2. ProtectedRoute checks authentication
   ↓
3. If not authenticated → redirect to /admin/login
   ↓
4. If authenticated but wrong role → show "Access Denied"
   ↓
5. If authenticated with correct role → show page
```

### Logout Flow:
```
1. User clicks "Sign Out"
   ↓
2. Clear user state in AuthContext
   ↓
3. Remove token from localStorage
   ↓
4. Redirect to /admin/login
```

---

## 🎉 SUCCESS INDICATORS

You'll know it's working when:

✅ Login page shows demo credentials
✅ Successful login redirects to dashboard
✅ Sidebar shows your name and role
✅ Invalid credentials show error message
✅ Logout button works and redirects to login
✅ Accessing /admin without login redirects to login page
✅ Page refresh keeps you logged in
✅ Guest account is denied admin access

---

## 🚀 NEXT STEPS

Now that authentication works:

1. ✅ Admin login is complete
2. ⏳ Connect admin pages to real API data
3. ⏳ Implement booking management
4. ⏳ Add resort CRUD operations
5. ⏳ Connect payment system

---

## 📞 NEED HELP?

**Backend not responding?**
```bash
cd backend
npm install
npm run prisma:generate
npm run dev
```

**Database not seeded?**
```bash
cd backend
npm run prisma:seed
```

**Frontend errors?**
```bash
npm install
npm run dev
```

---

**🎊 Admin login system is now fully functional and connected to the backend!**
