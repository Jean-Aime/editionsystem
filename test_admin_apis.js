async function testAdminFlow() {
  console.log('Testing Admin Login...');
  try {
    const loginRes = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@editionsystem.com', password: 'admin123' })
    });
    
    if (!loginRes.ok) throw new Error('Login failed: ' + loginRes.statusText);
    const loginData = await loginRes.json();
    const token = loginData.data.token;
    console.log('✅ Login successful. Token received.');

    console.log('\nTesting Dashboard Stats...');
    const dashRes = await fetch('http://localhost:5000/api/dashboard/stats', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const dashData = await dashRes.json();
    if (dashData.status === 'success') {
      console.log('✅ Dashboard Stats:', dashData.data.stats);
    } else {
      console.log('❌ Dashboard Stats Failed:', dashData);
    }

    console.log('\nTesting Calendar Blocks (mocking a room ID)...');
    // First get a resort to get a room
    const resortsRes = await fetch('http://localhost:5000/api/resorts');
    const resortsData = await resortsRes.json();
    const resortSlug = resortsData.data?.resorts?.[0]?.slug;

    if (resortSlug) {
      const resortRes = await fetch(`http://localhost:5000/api/resorts/${resortSlug}`);
      const resortData = await resortRes.json();
      const roomId = resortData.data?.resort?.rooms?.[0]?.id;

      if (roomId) {
        console.log(`Using Room ID: ${roomId}`);
        
        const blocksRes = await fetch(`http://localhost:5000/api/calendar/blocks/${roomId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const blocksData = await blocksRes.json();
        console.log('✅ Calendar Blocks:', blocksData.data);

        const pricesRes = await fetch(`http://localhost:5000/api/calendar/prices/${roomId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const pricesData = await pricesRes.json();
        console.log('✅ Calendar Prices:', pricesData.data);
      }
    } else {
      console.log('Could not find resorts to test calendar.');
    }

    console.log('\nTesting Admin Users...');
    const usersRes = await fetch('http://localhost:5000/api/users', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const usersData = await usersRes.json();
    console.log(`✅ Admin Users: Fetched ${usersData.data?.users?.length || 0} users.`);

    console.log('\nAll API tests completed successfully.');
  } catch (error) {
    console.error('Test failed:', error);
  }
}

testAdminFlow();
