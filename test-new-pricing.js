// Test the NEW resort pricing system
const API_URL = 'http://localhost:5000';

async function testNewPricingSystem() {
  console.log('🧪 Testing NEW Resort Pricing System...\n');

  // Get resort ID
  const resortsResponse = await fetch(`${API_URL}/api/resorts`);
  const resortsData = await resortsResponse.json();
  const resort = resortsData.data.resorts[0];
  console.log(`✅ Resort: ${resort.name} (ID: ${resort.id})\n`);

  // Test NEW API endpoint
  const today = new Date();
  const futureDate = new Date();
  futureDate.setDate(today.getDate() + 30);
  
  const startDate = today.toISOString().split('T')[0];
  const endDate = futureDate.toISOString().split('T')[0];

  console.log(`📅 Fetching from NEW API...`);
  const url = `${API_URL}/api/resort-pricing/${resort.id}/calendar?startDate=${startDate}&endDate=${endDate}`;
  console.log(`   URL: ${url}\n`);
  
  const response = await fetch(url);
  const data = await response.json();

  if (data.status === 'success') {
    console.log(`✅ API Status: ${data.status}`);
    console.log(`📊 Calendar entries: ${data.data.calendar.length}`);
    console.log(`🏨 Resort: ${data.data.resort.name}\n`);
    
    // Show first 10 days
    console.log(`📅 First 10 days of pricing:`);
    data.data.calendar.slice(0, 10).forEach(day => {
      const priceDisplay = day.price ? `$${day.price}` : 'No price set';
      console.log(`   ${day.date}: ${priceDisplay} (Blocked: ${day.isBlocked})`);
    });
    
    // Count admin-set prices
    const adminPrices = data.data.calendar.filter(d => d.price !== null);
    console.log(`\n💰 Admin-set prices: ${adminPrices.length} days`);
    
    if (adminPrices.length > 0) {
      console.log(`✅ SUCCESS! Admin prices are being returned!`);
      console.log(`   Sample: ${adminPrices[0].date} = $${adminPrices[0].price}`);
    } else {
      console.log(`⚠️ No admin prices found - all dates have null prices`);
    }
  } else {
    console.log(`❌ API Error:`, data);
  }
}

testNewPricingSystem().catch(console.error);
