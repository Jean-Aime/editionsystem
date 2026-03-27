// Simple test script to verify pricing API
const API_URL = 'http://localhost:5000';

async function testPricingAPI() {
  console.log('🧪 Testing Pricing API...\n');

  // Step 1: Get resorts
  console.log('1️⃣ Fetching resorts...');
  const resortsResponse = await fetch(`${API_URL}/api/resorts`);
  const resortsData = await resortsResponse.json();
  const resort = resortsData.data.resorts[0];
  console.log(`   ✅ Found resort: ${resort.name} (ID: ${resort.id})\n`);

  // Step 2: Test resort pricing calendar API
  const today = new Date();
  const futureDate = new Date();
  futureDate.setDate(today.getDate() + 30);
  
  const startDate = today.toISOString().split('T')[0];
  const endDate = futureDate.toISOString().split('T')[0];

  console.log(`2️⃣ Fetching pricing calendar for resort...`);
  console.log(`   Date range: ${startDate} to ${endDate}`);
  
  const pricingUrl = `${API_URL}/api/availability/resort/${resort.id}/calendar?startDate=${startDate}&endDate=${endDate}`;
  console.log(`   URL: ${pricingUrl}\n`);
  
  const pricingResponse = await fetch(pricingUrl);
  const pricingData = await pricingResponse.json();

  if (pricingData.status === 'success') {
    console.log(`   ✅ API Response Status: ${pricingData.status}`);
    console.log(`   📊 Calendar entries: ${pricingData.data.calendar.length}`);
    console.log(`   💰 Highest priced room: ${pricingData.data.highestPricedRoom.name} ($${pricingData.data.highestPricedRoom.basePrice})\n`);
    
    // Show first 5 days of pricing
    console.log(`3️⃣ Sample pricing data (first 5 days):`);
    pricingData.data.calendar.slice(0, 5).forEach(day => {
      console.log(`   📅 ${day.date}: Single=$${day.singleOccupancy}, Double=$${day.doubleOccupancy}, Blocked=${day.isBlocked}`);
    });
    
    // Check if any admin-set prices exist (prices different from base price)
    const basePrice = pricingData.data.highestPricedRoom.basePrice;
    const adminSetPrices = pricingData.data.calendar.filter(day => 
      day.doubleOccupancy !== basePrice
    );
    
    console.log(`\n4️⃣ Admin-set prices found: ${adminSetPrices.length}`);
    if (adminSetPrices.length > 0) {
      console.log(`   ✅ ADMIN PRICES ARE WORKING!`);
      adminSetPrices.slice(0, 3).forEach(day => {
        console.log(`   💰 ${day.date}: $${day.doubleOccupancy} (custom price)`);
      });
    } else {
      console.log(`   ⚠️ No admin-set prices found - all using base price ($${basePrice})`);
      console.log(`   ℹ️ This means admin hasn't set custom prices yet, or they're not being saved.`);
    }
  } else {
    console.log(`   ❌ API Error:`, pricingData);
  }
}

testPricingAPI().catch(console.error);
