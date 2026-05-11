import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

const API_URL = process.env.VITE_API_URL || 'http://localhost:5000';

interface TestResult {
  name: string;
  status: 'PASS' | 'FAIL';
  message: string;
  duration: number;
}

const results: TestResult[] = [];

async function testEndpoint(
  name: string,
  endpoint: string,
  method: string = 'GET',
  body?: any,
  token?: string
): Promise<TestResult> {
  const startTime = Date.now();
  
  try {
    const headers: any = {
      'Content-Type': 'application/json',
    };
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    const options: any = {
      method,
      headers,
    };
    
    if (body) {
      options.body = JSON.stringify(body);
    }
    
    const response = await fetch(`${API_URL}${endpoint}`, options);
    const duration = Date.now() - startTime;
    
    if (response.ok) {
      const data = await response.json();
      return {
        name,
        status: 'PASS',
        message: `${response.status} - ${data.status || 'success'}`,
        duration,
      };
    } else {
      const error = await response.text();
      return {
        name,
        status: 'FAIL',
        message: `${response.status} - ${error.substring(0, 100)}`,
        duration,
      };
    }
  } catch (error: any) {
    const duration = Date.now() - startTime;
    return {
      name,
      status: 'FAIL',
      message: error.message,
      duration,
    };
  }
}

async function runTests() {
  console.log('\n╔═══════════════════════════════════════════════════════════╗');
  console.log('║   BACKEND-FRONTEND INTEGRATION TEST SUITE                ║');
  console.log('╚═══════════════════════════════════════════════════════════╝\n');
  
  console.log(`🌐 Testing API at: ${API_URL}\n`);
  
  // Test 1: Health Check
  console.log('🔍 Test 1: Health Check...');
  results.push(await testEndpoint('Health Check', '/api/health'));
  
  // Test 2: Get All Resorts (Public)
  console.log('🔍 Test 2: Get All Resorts (Public)...');
  results.push(await testEndpoint('Get All Resorts', '/api/resorts'));
  
  // Test 3: Get Resort by Slug (Public)
  console.log('🔍 Test 3: Get Resort by Slug (Public)...');
  results.push(await testEndpoint('Get Resort by Slug', '/api/resorts/gorillas-nest'));
  
  // Test 4: Get All Rooms (Public)
  console.log('🔍 Test 4: Get All Rooms (Public)...');
  results.push(await testEndpoint('Get All Rooms', '/api/rooms'));
  
  // Test 5: Check Availability (Public)
  console.log('🔍 Test 5: Check Room Availability (Public)...');
  const checkInDate = new Date();
  checkInDate.setDate(checkInDate.getDate() + 7);
  const checkOutDate = new Date();
  checkOutDate.setDate(checkOutDate.getDate() + 10);
  results.push(
    await testEndpoint(
      'Check Availability',
      `/api/bookings/availability?checkInDate=${checkInDate.toISOString()}&checkOutDate=${checkOutDate.toISOString()}`
    )
  );
  
  // Test 6: Get Experiences (Public)
  console.log('🔍 Test 6: Get Experiences (Public)...');
  results.push(await testEndpoint('Get Experiences', '/api/experiences'));
  
  // Test 7: Get Dining Options (Public)
  console.log('🔍 Test 7: Get Dining Options (Public)...');
  results.push(await testEndpoint('Get Dining', '/api/dining'));
  
  // Test 8: Get Accommodations (Public)
  console.log('🔍 Test 8: Get Accommodations (Public)...');
  results.push(await testEndpoint('Get Accommodations', '/api/accommodations'));
  
  // Test 9: Login (Authentication)
  console.log('🔍 Test 9: Admin Login (Authentication)...');
  const loginResult = await testEndpoint(
    'Admin Login',
    '/api/auth/login',
    'POST',
    {
      email: 'admin@mpho-editions.com',
      password: 'admin123',
    }
  );
  results.push(loginResult);
  
  // Test 10: Get Resort Pricing Calendar (Public)
  console.log('🔍 Test 10: Get Resort Pricing Calendar (Public)...');
  results.push(
    await testEndpoint(
      'Get Resort Pricing',
      '/api/resort-pricing/calendar?year=2024&month=12'
    )
  );
  
  // Test 11: CORS Headers
  console.log('🔍 Test 11: Testing CORS Configuration...');
  try {
    const response = await fetch(`${API_URL}/api/health`, {
      method: 'OPTIONS',
    });
    results.push({
      name: 'CORS Configuration',
      status: response.ok ? 'PASS' : 'FAIL',
      message: `CORS headers present: ${response.headers.has('access-control-allow-origin')}`,
      duration: 0,
    });
  } catch (error: any) {
    results.push({
      name: 'CORS Configuration',
      status: 'FAIL',
      message: error.message,
      duration: 0,
    });
  }
  
  // Test 12: Error Handling
  console.log('🔍 Test 12: Testing Error Handling...');
  results.push(await testEndpoint('404 Error Handling', '/api/nonexistent'));
  
  // Print Results
  console.log('\n╔═══════════════════════════════════════════════════════════╗');
  console.log('║                    TEST RESULTS                           ║');
  console.log('╚═══════════════════════════════════════════════════════════╝\n');
  
  let passCount = 0;
  let failCount = 0;
  
  results.forEach((result, index) => {
    const icon = result.status === 'PASS' ? '✅' : '❌';
    const status = result.status === 'PASS' ? 'PASS' : 'FAIL';
    
    if (result.status === 'PASS') passCount++;
    else failCount++;
    
    console.log(`${icon} Test ${index + 1}: ${result.name}`);
    console.log(`   Status: ${status}`);
    console.log(`   Message: ${result.message}`);
    console.log(`   Duration: ${result.duration}ms\n`);
  });
  
  // Summary
  console.log('╔═══════════════════════════════════════════════════════════╗');
  console.log('║                    SUMMARY                                ║');
  console.log('╠═══════════════════════════════════════════════════════════╣');
  console.log(`║  Total Tests: ${results.length.toString().padEnd(44)}║`);
  console.log(`║  ✅ Passed: ${passCount.toString().padEnd(46)}║`);
  console.log(`║  ❌ Failed: ${failCount.toString().padEnd(46)}║`);
  console.log(`║  Success Rate: ${((passCount / results.length) * 100).toFixed(1)}%${' '.repeat(39)}║`);
  console.log('╚═══════════════════════════════════════════════════════════╝\n');
  
  if (failCount === 0) {
    console.log('🎉 ALL TESTS PASSED! Backend-Frontend integration is working perfectly.\n');
  } else {
    console.log('⚠️  SOME TESTS FAILED. Please review the errors above.\n');
    
    console.log('🔧 COMMON ISSUES:');
    console.log('  1. Backend server not running - Run: cd backend && npm run dev');
    console.log('  2. Database not connected - Check PostgreSQL and DATABASE_URL');
    console.log('  3. Wrong API URL - Check VITE_API_URL in .env file');
    console.log('  4. Missing data - Run: cd backend && npm run prisma:seed');
    console.log('  5. CORS issues - Check FRONTEND_URL in backend/.env\n');
  }
  
  process.exit(failCount > 0 ? 1 : 0);
}

runTests();
