# 🌐 Namecheap Deployment Guide - MPHO EDITION System

## 📋 Overview

Deploying a Node.js + React + MySQL application to Namecheap requires a different approach than cloud platforms. Namecheap offers shared hosting and VPS options.

---

## ⚠️ IMPORTANT: Namecheap Hosting Limitations

### **Shared Hosting (cPanel)**
- ❌ **Does NOT support Node.js applications** (only PHP, Python, Ruby)
- ✅ Can host static HTML/CSS/JS files
- ✅ Includes MySQL database
- ❌ Cannot run Express.js backend

### **VPS Hosting**
- ✅ Full control - can run Node.js
- ✅ Can install and configure everything
- ✅ MySQL database included
- 💰 More expensive ($6.88+/month)

---

## 🎯 RECOMMENDED DEPLOYMENT STRATEGY FOR NAMECHEAP

### **Option 1: Hybrid Approach (Recommended)**

**Frontend**: Namecheap Shared Hosting (static files)
**Backend + Database**: Railway/Render (free tier)

**Pros:**
- Use your existing Namecheap hosting
- Free backend hosting
- Easy to set up
- Best performance

**Cost**: $0-5/month (just Railway/Render backend)

### **Option 2: Full VPS Deployment**

**Everything**: Namecheap VPS

**Pros:**
- Everything in one place
- Full control
- Custom domain included

**Cons:**
- More expensive ($6.88+/month)
- Requires server management skills
- Manual setup and maintenance

**Cost**: $6.88-24.88/month

---

## 🚀 OPTION 1: HYBRID DEPLOYMENT (EASIEST)

### **Step 1: Deploy Backend to Railway (Free)**

Follow the Railway deployment guide from `DEPLOYMENT_GUIDE.md`:

1. Go to [railway.app](https://railway.app)
2. Deploy MySQL database
3. Deploy backend from GitHub
4. Get backend URL: `https://your-backend.railway.app`

### **Step 2: Build Frontend for Production**

```bash
# In your project root
npm run build
```

This creates a `dist` folder with static files.

### **Step 3: Upload to Namecheap cPanel**

1. **Login to Namecheap cPanel**
   - Go to namecheap.com → Account → Hosting List
   - Click "Manage" → "cPanel"

2. **Open File Manager**
   - Navigate to `public_html` folder
   - Delete default files (index.html, etc.)

3. **Upload Your Build Files**
   - Upload everything from `dist` folder
   - Make sure `index.html` is in `public_html` root

4. **Create .htaccess for React Router**

Create `public_html/.htaccess`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>

# Enable GZIP compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>

# Browser caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

### **Step 4: Configure Environment Variables**

Since Namecheap shared hosting doesn't support build-time env vars, you need to hardcode the API URL or use a config file.

**Option A: Create a config file**

Create `public_html/config.js`:

```javascript
window.ENV = {
  VITE_API_URL: 'https://your-backend.railway.app',
  VITE_APP_NAME: 'MPHO EDITION'
};
```

Update `public_html/index.html` to load it:

```html
<head>
  <script src="/config.js"></script>
  <!-- other head content -->
</head>
```

Update your API client to use `window.ENV.VITE_API_URL`

**Option B: Rebuild with production URL**

Before building, update `.env.production`:

```env
VITE_API_URL=https://your-backend.railway.app
```

Then rebuild:
```bash
npm run build
```

### **Step 5: Test Your Deployment**

1. Visit your domain: `https://yourdomain.com`
2. Check if frontend loads
3. Try logging in (should connect to Railway backend)
4. Check browser console for errors

---

## 🖥️ OPTION 2: FULL VPS DEPLOYMENT

### **Prerequisites**

- Namecheap VPS plan ($6.88+/month)
- SSH access
- Basic Linux command knowledge

### **Step 1: Order Namecheap VPS**

1. Go to namecheap.com → Hosting → VPS Hosting
2. Choose a plan (Pulsar or higher)
3. Select OS: **Ubuntu 22.04 LTS**
4. Complete purchase

### **Step 2: Connect via SSH**

```bash
ssh root@your-vps-ip
```

### **Step 3: Install Node.js**

```bash
# Update system
apt update && apt upgrade -y

# Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# Verify installation
node --version
npm --version
```

### **Step 4: Install MySQL**

```bash
# Install MySQL
apt install -y mysql-server

# Secure MySQL
mysql_secure_installation

# Create database
mysql -u root -p
```

In MySQL:
```sql
CREATE DATABASE editionsystem;
CREATE USER 'editionuser'@'localhost' IDENTIFIED BY 'strong_password_here';
GRANT ALL PRIVILEGES ON editionsystem.* TO 'editionuser'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### **Step 5: Install Nginx**

```bash
apt install -y nginx
systemctl start nginx
systemctl enable nginx
```

### **Step 6: Clone Your Repository**

```bash
# Install Git
apt install -y git

# Clone your repo
cd /var/www
git clone https://github.com/yourusername/editionsystem.git
cd editionsystem
```

### **Step 7: Set Up Backend**

```bash
cd backend

# Install dependencies
npm install

# Create .env file
nano .env
```

Add:
```env
NODE_ENV=production
PORT=5000
DATABASE_URL=mysql://editionuser:strong_password_here@localhost:3306/editionsystem
JWT_SECRET=your-super-secret-production-jwt-key
JWT_EXPIRES_IN=7d
FRONTEND_URL=https://yourdomain.com
```

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate deploy

# Build backend
npm run build
```

### **Step 8: Set Up Frontend**

```bash
cd /var/www/editionsystem

# Create .env.production
nano .env.production
```

Add:
```env
VITE_API_URL=https://yourdomain.com/api
VITE_APP_NAME=MPHO EDITION
```

```bash
# Install dependencies
npm install

# Build frontend
npm run build
```

### **Step 9: Install PM2 (Process Manager)**

```bash
npm install -g pm2

# Start backend
cd /var/www/editionsystem/backend
pm2 start dist/server.js --name "edition-backend"

# Save PM2 configuration
pm2 save
pm2 startup
```

### **Step 10: Configure Nginx**

```bash
nano /etc/nginx/sites-available/editionsystem
```

Add:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Frontend
    root /var/www/editionsystem/dist;
    index index.html;

    # Frontend routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Static files caching
    location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

```bash
# Enable site
ln -s /etc/nginx/sites-available/editionsystem /etc/nginx/sites-enabled/

# Remove default site
rm /etc/nginx/sites-enabled/default

# Test Nginx configuration
nginx -t

# Restart Nginx
systemctl restart nginx
```

### **Step 11: Install SSL Certificate (Free)**

```bash
# Install Certbot
apt install -y certbot python3-certbot-nginx

# Get SSL certificate
certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal
certbot renew --dry-run
```

### **Step 12: Configure Firewall**

```bash
# Install UFW
apt install -y ufw

# Allow SSH, HTTP, HTTPS
ufw allow ssh
ufw allow 80/tcp
ufw allow 443/tcp

# Enable firewall
ufw enable
```

---

## 📊 COMPARISON: Hybrid vs VPS

| Feature | Hybrid (Namecheap + Railway) | Full VPS |
|---------|------------------------------|----------|
| **Cost** | $0-5/month | $6.88-24.88/month |
| **Setup Time** | 30 minutes | 2-3 hours |
| **Maintenance** | Minimal | Manual updates |
| **Performance** | Excellent | Good |
| **Scalability** | Easy | Manual |
| **SSL** | Automatic | Manual setup |
| **Backups** | Automatic | Manual |
| **Technical Skill** | Beginner | Intermediate |

---

## 🎯 RECOMMENDED APPROACH

### **For Most Users: Hybrid Deployment**

1. **Frontend**: Namecheap shared hosting (static files)
2. **Backend**: Railway (free tier)
3. **Database**: Railway MySQL (free tier)

**Why?**
- Easiest setup
- Lowest cost
- Automatic SSL
- Automatic backups
- No server maintenance

### **For Advanced Users: VPS**

Only if you:
- Need full control
- Want everything in one place
- Have Linux/server experience
- Need custom server configuration

---

## 📝 DEPLOYMENT CHECKLIST

### Hybrid Deployment:
- [ ] Deploy backend to Railway
- [ ] Get Railway backend URL
- [ ] Build frontend with production API URL
- [ ] Upload dist files to Namecheap cPanel
- [ ] Create .htaccess for routing
- [ ] Test frontend on your domain
- [ ] Verify API calls work

### VPS Deployment:
- [ ] Order Namecheap VPS
- [ ] Install Node.js, MySQL, Nginx
- [ ] Clone repository
- [ ] Configure database
- [ ] Set up environment variables
- [ ] Build backend and frontend
- [ ] Configure PM2
- [ ] Set up Nginx reverse proxy
- [ ] Install SSL certificate
- [ ] Configure firewall
- [ ] Test complete application

---

## 🔧 Troubleshooting

### Frontend loads but API fails
- Check `VITE_API_URL` is correct
- Verify Railway backend is running
- Check CORS settings in backend

### VPS: Backend won't start
- Check PM2 logs: `pm2 logs edition-backend`
- Verify database connection
- Check environment variables

### VPS: Nginx errors
- Check Nginx logs: `tail -f /var/log/nginx/error.log`
- Test config: `nginx -t`
- Verify file permissions

---

## 💡 QUICK START RECOMMENDATION

**Start with Hybrid Deployment:**

1. Deploy backend to Railway (15 min)
2. Build frontend (2 min)
3. Upload to Namecheap (10 min)
4. Test (5 min)

**Total: ~30 minutes**

If you need more control later, you can always migrate to VPS.

---

**Need help? Follow the step-by-step guide above or ask for assistance!** 🚀
