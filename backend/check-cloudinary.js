/**
 * Cloudinary Configuration Diagnostic Tool
 * Run this to verify your Cloudinary setup
 */

require('dotenv').config();
const { v2: cloudinary } = require('cloudinary');

console.log('\n🔍 CLOUDINARY CONFIGURATION DIAGNOSTIC\n');
console.log('=' .repeat(60));

// Check environment variables
console.log('\n1️⃣  Environment Variables Check:');
console.log('   CLOUDINARY_CLOUD_NAME:', process.env.CLOUDINARY_CLOUD_NAME ? '✅ Set' : '❌ Missing');
console.log('   CLOUDINARY_API_KEY:', process.env.CLOUDINARY_API_KEY ? '✅ Set' : '❌ Missing');
console.log('   CLOUDINARY_API_SECRET:', process.env.CLOUDINARY_API_SECRET ? '✅ Set' : '❌ Missing');

if (process.env.CLOUDINARY_CLOUD_NAME) {
  console.log('\n   Cloud Name:', process.env.CLOUDINARY_CLOUD_NAME);
}
if (process.env.CLOUDINARY_API_KEY) {
  console.log('   API Key:', process.env.CLOUDINARY_API_KEY.substring(0, 8) + '...');
}

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Test connection
console.log('\n2️⃣  Testing Cloudinary Connection:');

async function testCloudinary() {
  try {
    // Try to ping Cloudinary API
    const result = await cloudinary.api.ping();
    console.log('   ✅ Connection successful!');
    console.log('   Response:', result);
    
    // Try to list resources (limited to 1)
    console.log('\n3️⃣  Testing API Access:');
    const resources = await cloudinary.api.resources({ max_results: 1 });
    console.log('   ✅ API access working!');
    console.log('   Total resources in account:', resources.total_count || 0);
    
    console.log('\n✅ CLOUDINARY IS PROPERLY CONFIGURED!\n');
    console.log('=' .repeat(60));
    console.log('Your Cloudinary setup is working correctly.');
    console.log('If uploads are still failing, check:');
    console.log('  - File size limits (current: 5MB)');
    console.log('  - File type restrictions');
    console.log('  - Network connectivity');
    console.log('  - Backend server logs for detailed errors');
    console.log('=' .repeat(60) + '\n');
    
  } catch (error) {
    console.error('   ❌ Connection failed!');
    console.error('\n   Error details:');
    console.error('   Message:', error.message);
    console.error('   Error:', error.error?.message || error.toString());
    
    console.log('\n❌ CLOUDINARY CONFIGURATION ISSUE DETECTED!\n');
    console.log('=' .repeat(60));
    console.log('Please verify:');
    console.log('  1. Your Cloudinary credentials are correct');
    console.log('  2. Your .env file is in the backend folder');
    console.log('  3. Environment variables are loaded (restart server)');
    console.log('  4. Your Cloudinary account is active');
    console.log('\nGet your credentials from:');
    console.log('  https://console.cloudinary.com/console');
    console.log('=' .repeat(60) + '\n');
    
    process.exit(1);
  }
}

// Run the test
if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
  console.log('\n❌ MISSING CLOUDINARY CREDENTIALS!\n');
  console.log('=' .repeat(60));
  console.log('Please add these to your backend/.env file:');
  console.log('\nCLOUDINARY_CLOUD_NAME=your_cloud_name');
  console.log('CLOUDINARY_API_KEY=your_api_key');
  console.log('CLOUDINARY_API_SECRET=your_api_secret');
  console.log('\nGet your credentials from:');
  console.log('  https://console.cloudinary.com/console');
  console.log('=' .repeat(60) + '\n');
  process.exit(1);
} else {
  testCloudinary();
}
