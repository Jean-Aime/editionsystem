# Backend Production Environment Variables

Copy these to your Railway/Render environment variables:

```env
# Server Configuration
NODE_ENV=production
PORT=5000

# Database - Railway will provide this automatically
DATABASE_URL=mysql://user:password@host:port/database

# JWT Configuration - CHANGE THESE!
JWT_SECRET=change-this-to-a-very-long-random-string-min-32-characters
JWT_EXPIRES_IN=7d

# Frontend URL - UPDATE with your Vercel URL
FRONTEND_URL=https://your-app.vercel.app

# Stripe Payment Gateway - UPDATE with production keys
STRIPE_SECRET_KEY=sk_live_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_live_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Email Configuration (Optional)
SENDGRID_API_KEY=your_sendgrid_api_key
FROM_EMAIL=noreply@mphoedition.com

# SMS Configuration (Optional)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890

# Image Upload (Recommended for production)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Important Notes:

1. **Never commit .env files to Git**
2. **Generate a strong JWT_SECRET** (use: `openssl rand -base64 32`)
3. **Update FRONTEND_URL** after deploying to Vercel
4. **Use production Stripe keys** (not test keys)
5. **Railway provides DATABASE_URL** automatically when you add MySQL service
