# 🗄️ Database Migration Guide - Local to Production

## 📋 Overview
This guide will help you migrate your local PostgreSQL database to Render's production database.

---

## 🔄 STEP 1: Export Local Database

### Option A: Using pg_dump (Recommended)

**1. Open Command Prompt/PowerShell**

**2. Export your database:**
```bash
pg_dump -U postgres -d editionsystem -F c -b -v -f "C:\xampp\htdocs\editionsystem\backend\database_backup.dump"
```

**Or export as SQL file:**
```bash
pg_dump -U postgres -d editionsystem > "C:\xampp\htdocs\editionsystem\backend\database_backup.sql"
```

**Enter your PostgreSQL password when prompted** (BARIHUJE based on your .env)

### Option B: Using pgAdmin

1. **Open pgAdmin**
2. **Right-click on `editionsystem` database**
3. **Select "Backup..."**
4. **Configure backup:**
   - Filename: `database_backup.dump`
   - Format: Custom or Plain
   - Encoding: UTF8
5. **Click "Backup"**

---

## 📤 STEP 2: Get Render Database Credentials

**1. Go to Render Dashboard**
   - Navigate to your PostgreSQL database service
   - Click on "Connect" tab

**2. Copy these details:**
   ```
   Host: dpg-xxxxx.oregon-postgres.render.com
   Database: editionsystem_xxxx
   User: editionsystem_xxxx_user
   Password: [long password]
   Port: 5432
   ```

**3. Copy the External Database URL:**
   ```
   postgresql://user:password@host:5432/database
   ```

---

## 📥 STEP 3: Import to Render Database

### Option A: Using psql Command Line

**1. Install PostgreSQL client** (if not already installed)

**2. Import the database:**

**If you exported as .dump file:**
```bash
pg_restore -h dpg-xxxxx.oregon-postgres.render.com -U editionsystem_xxxx_user -d editionsystem_xxxx -v "C:\xampp\htdocs\editionsystem\backend\database_backup.dump"
```

**If you exported as .sql file:**
```bash
psql -h dpg-xxxxx.oregon-postgres.render.com -U editionsystem_xxxx_user -d editionsystem_xxxx < "C:\xampp\htdocs\editionsystem\backend\database_backup.sql"
```

**Enter the Render database password when prompted**

### Option B: Using Render Shell (For smaller databases)

**1. Go to Render Dashboard** → Your backend service → Shell

**2. Upload your SQL file** (if small enough)

**3. Run:**
```bash
psql $DATABASE_URL < database_backup.sql
```

### Option C: Using pgAdmin (GUI Method)

**1. Open pgAdmin**

**2. Add New Server:**
   - Name: Render Production
   - Host: dpg-xxxxx.oregon-postgres.render.com
   - Port: 5432
   - Database: editionsystem_xxxx
   - Username: editionsystem_xxxx_user
   - Password: [from Render]

**3. Connect to Render database**

**4. Right-click on database → Restore**
   - Select your backup file
   - Click "Restore"

---

## 🔍 STEP 4: Verify Migration

### Check Tables Exist

**Connect to Render database and run:**
```sql
-- List all tables
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';

-- Count records in key tables
SELECT 'resorts' as table_name, COUNT(*) as count FROM "Resort"
UNION ALL
SELECT 'rooms', COUNT(*) FROM "Room"
UNION ALL
SELECT 'users', COUNT(*) FROM "User"
UNION ALL
SELECT 'bookings', COUNT(*) FROM "Booking";
```

### Test from Backend

**1. Update your backend .env temporarily:**
```env
DATABASE_URL=postgresql://user:password@dpg-xxxxx.oregon-postgres.render.com:5432/database
```

**2. Test connection:**
```bash
cd backend
npx prisma db pull
npx prisma studio
```

**3. Verify data appears in Prisma Studio**

---

## ⚠️ IMPORTANT: Handle Image Paths

Your local database likely has image paths like:
```
/uploads/resorts/resort-123.jpg
```

But production uses Cloudinary URLs:
```
https://res.cloudinary.com/your-cloud/image/upload/v123/resort.jpg
```

### Option 1: Update Image URLs in Database

**Run this SQL on Render database:**
```sql
-- Update resort images (example - adjust as needed)
UPDATE "Resort" 
SET image = 'https://your-cloudinary-url.com/default-resort.jpg'
WHERE image LIKE '/uploads/%';

-- Update room images
UPDATE "Room" 
SET image = 'https://your-cloudinary-url.com/default-room.jpg'
WHERE image LIKE '/uploads/%';
```

### Option 2: Upload Local Images to Cloudinary

**1. Use Cloudinary Upload API or Dashboard**

**2. Update database with new URLs**

---

## 🚀 STEP 5: Deploy Backend with Production Database

**1. Go to Render Dashboard** → Your backend service

**2. Update DATABASE_URL environment variable:**
   ```
   DATABASE_URL=postgresql://user:password@dpg-xxxxx.oregon-postgres.render.com:5432/database
   ```

**3. Deploy latest code:**
   - Click "Manual Deploy" → "Deploy latest commit"

**4. Check logs for successful connection**

---

## ✅ Quick Migration Commands

```bash
# 1. Export local database
pg_dump -U postgres -d editionsystem > database_backup.sql

# 2. Import to Render (replace with your Render credentials)
psql -h dpg-xxxxx.oregon-postgres.render.com -U editionsystem_user -d editionsystem_db < database_backup.sql

# 3. Verify migration
psql -h dpg-xxxxx.oregon-postgres.render.com -U editionsystem_user -d editionsystem_db -c "SELECT COUNT(*) FROM \"Resort\";"

# 4. Run Prisma migrations on production
npx prisma migrate deploy
```

---

## 🐛 Troubleshooting

### Error: "password authentication failed"
**Solution:** 
- Double-check Render database password
- Ensure you're using the correct username
- Try copying password from Render dashboard again

### Error: "relation does not exist"
**Solution:**
- Run Prisma migrations first: `npx prisma migrate deploy`
- Or use `npx prisma db push` to sync schema

### Error: "permission denied"
**Solution:**
- Ensure Render database user has proper permissions
- Try connecting as the database owner

### Data imported but images not showing
**Solution:**
- Update image URLs to use Cloudinary
- Re-upload images to Cloudinary
- Update database image paths

---

## 📊 Data Verification Checklist

After migration, verify:
- [ ] All tables exist
- [ ] Resort data is present
- [ ] Room data is present
- [ ] User accounts exist (especially admin)
- [ ] Bookings are intact
- [ ] Pricing data is available
- [ ] Relationships are maintained (foreign keys)
- [ ] Image URLs are updated/working

---

## 🔐 Security Notes

- **Never commit database dumps to Git**
- **Delete backup files after migration**
- **Use strong passwords for production database**
- **Restrict database access to Render services only**
- **Enable SSL for database connections**

---

## 💡 Alternative: Fresh Start with Seed Data

If you prefer a clean start:

**1. Create seed data file:**
```typescript
// backend/prisma/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  await prisma.user.create({
    data: {
      email: 'admin@mphoedition.com',
      password: 'hashed_password',
      firstName: 'Admin',
      lastName: 'User',
      role: 'SUPER_ADMIN'
    }
  });

  // Add your resorts, rooms, etc.
}

main();
```

**2. Run seed:**
```bash
npx prisma db seed
```

---

**🎉 Your production database is now synced with your local data!**

Need help? Check Render logs and verify database connection string.
