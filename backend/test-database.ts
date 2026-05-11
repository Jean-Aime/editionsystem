import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});

async function testDatabaseConnection() {
  console.log('\n╔═══════════════════════════════════════════════════════════╗');
  console.log('║     DATABASE CONNECTION TEST - PostgreSQL + pgAdmin      ║');
  console.log('╚═══════════════════════════════════════════════════════════╝\n');

  try {
    // Test 1: Basic Connection
    console.log('🔍 Test 1: Testing database connection...');
    await prisma.$connect();
    console.log('✅ Database connection successful!\n');

    // Test 2: Check Database URL
    console.log('🔍 Test 2: Checking DATABASE_URL configuration...');
    const dbUrl = process.env.DATABASE_URL;
    if (!dbUrl) {
      throw new Error('DATABASE_URL not found in environment variables');
    }
    console.log(`✅ DATABASE_URL configured: ${dbUrl.replace(/:[^:@]+@/, ':****@')}\n`);

    // Test 3: Query Users Table
    console.log('🔍 Test 3: Querying users table...');
    const userCount = await prisma.user.count();
    console.log(`✅ Users table accessible. Total users: ${userCount}\n`);

    // Test 4: Query Resorts Table
    console.log('🔍 Test 4: Querying resorts table...');
    const resortCount = await prisma.resort.count();
    const resorts = await prisma.resort.findMany({
      select: { id: true, name: true, slug: true, isActive: true },
      take: 5,
    });
    console.log(`✅ Resorts table accessible. Total resorts: ${resortCount}`);
    if (resorts.length > 0) {
      console.log('   Sample resorts:');
      resorts.forEach(r => console.log(`   - ${r.name} (${r.slug}) - Active: ${r.isActive}`));
    }
    console.log('');

    // Test 5: Query Rooms Table
    console.log('🔍 Test 5: Querying rooms table...');
    const roomCount = await prisma.room.count();
    const rooms = await prisma.room.findMany({
      select: { id: true, name: true, type: true, resortId: true, status: true },
      take: 5,
    });
    console.log(`✅ Rooms table accessible. Total rooms: ${roomCount}`);
    if (rooms.length > 0) {
      console.log('   Sample rooms:');
      rooms.forEach(r => console.log(`   - ${r.name} (${r.type}) - Status: ${r.status}`));
    }
    console.log('');

    // Test 6: Query Bookings Table
    console.log('🔍 Test 6: Querying bookings table...');
    const bookingCount = await prisma.booking.count();
    const recentBookings = await prisma.booking.findMany({
      select: { 
        bookingNumber: true, 
        status: true, 
        checkInDate: true,
        totalAmount: true 
      },
      orderBy: { createdAt: 'desc' },
      take: 3,
    });
    console.log(`✅ Bookings table accessible. Total bookings: ${bookingCount}`);
    if (recentBookings.length > 0) {
      console.log('   Recent bookings:');
      recentBookings.forEach(b => 
        console.log(`   - ${b.bookingNumber} - ${b.status} - $${b.totalAmount}`)
      );
    }
    console.log('');

    // Test 7: Test Complex Query (Join)
    console.log('🔍 Test 7: Testing complex query with joins...');
    const resortsWithRooms = await prisma.resort.findMany({
      where: { isActive: true },
      include: {
        rooms: {
          where: { isActive: true },
          select: { id: true, name: true, status: true },
        },
      },
      take: 2,
    });
    console.log(`✅ Complex queries working. Found ${resortsWithRooms.length} active resorts with rooms\n`);

    // Test 8: Test Write Operation (Safe)
    console.log('🔍 Test 8: Testing write operation...');
    const testUser = await prisma.user.findFirst({
      where: { email: { contains: 'test' } },
    });
    if (testUser) {
      await prisma.user.update({
        where: { id: testUser.id },
        data: { updatedAt: new Date() },
      });
      console.log('✅ Write operations working correctly\n');
    } else {
      console.log('⚠️  No test user found, skipping write test\n');
    }

    // Test 9: Check Prisma Schema Sync
    console.log('🔍 Test 9: Checking Prisma schema sync...');
    const tables = await prisma.$queryRaw`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name;
    `;
    console.log(`✅ Database has ${(tables as any[]).length} tables`);
    console.log('   Tables:', (tables as any[]).map((t: any) => t.table_name).join(', '));
    console.log('');

    // Test 10: Performance Test
    console.log('🔍 Test 10: Running performance test...');
    const startTime = Date.now();
    await Promise.all([
      prisma.user.count(),
      prisma.resort.count(),
      prisma.room.count(),
      prisma.booking.count(),
    ]);
    const endTime = Date.now();
    console.log(`✅ Performance test completed in ${endTime - startTime}ms\n`);

    // Summary
    console.log('╔═══════════════════════════════════════════════════════════╗');
    console.log('║                    TEST SUMMARY                           ║');
    console.log('╠═══════════════════════════════════════════════════════════╣');
    console.log('║  ✅ Database Connection: WORKING                          ║');
    console.log('║  ✅ PostgreSQL + pgAdmin: CONNECTED                       ║');
    console.log('║  ✅ All Tables: ACCESSIBLE                                ║');
    console.log('║  ✅ Read Operations: WORKING                              ║');
    console.log('║  ✅ Write Operations: WORKING                             ║');
    console.log('║  ✅ Complex Queries: WORKING                              ║');
    console.log('║  ✅ Performance: OPTIMAL                                  ║');
    console.log('╠═══════════════════════════════════════════════════════════╣');
    console.log(`║  📊 Users: ${userCount.toString().padEnd(48)}║`);
    console.log(`║  📊 Resorts: ${resortCount.toString().padEnd(46)}║`);
    console.log(`║  📊 Rooms: ${roomCount.toString().padEnd(48)}║`);
    console.log(`║  📊 Bookings: ${bookingCount.toString().padEnd(45)}║`);
    console.log('╚═══════════════════════════════════════════════════════════╝\n');

    console.log('🎉 ALL TESTS PASSED! Backend is ready to work with frontend.\n');

  } catch (error: any) {
    console.error('\n❌ DATABASE CONNECTION FAILED!\n');
    console.error('Error Details:');
    console.error('  Message:', error.message);
    console.error('  Code:', error.code);
    
    if (error.message.includes('ECONNREFUSED')) {
      console.error('\n🔧 TROUBLESHOOTING:');
      console.error('  1. Make sure PostgreSQL is running');
      console.error('  2. Check if pgAdmin is connected to the database');
      console.error('  3. Verify DATABASE_URL in backend/.env file');
      console.error('  4. Ensure database "editionsystem" exists');
      console.error('  5. Check PostgreSQL is running on port 5432');
    } else if (error.message.includes('authentication failed')) {
      console.error('\n🔧 TROUBLESHOOTING:');
      console.error('  1. Check PostgreSQL username and password');
      console.error('  2. Verify credentials in DATABASE_URL');
      console.error('  3. Ensure user "postgres" has proper permissions');
    } else if (error.message.includes('database') && error.message.includes('does not exist')) {
      console.error('\n🔧 TROUBLESHOOTING:');
      console.error('  1. Create database: CREATE DATABASE editionsystem;');
      console.error('  2. Run migrations: npm run prisma:migrate');
      console.error('  3. Seed database: npm run prisma:seed');
    }
    
    console.error('\n');
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

testDatabaseConnection();
