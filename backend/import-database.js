/**
 * Import database data from JSON export
 * Run this on Render to import your local data to production
 */

const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function importDatabase() {
  console.log('🔄 Starting database import...\n');

  try {
    // Read exported data
    const exportPath = path.join(__dirname, 'database_export.json');
    
    if (!fs.existsSync(exportPath)) {
      console.error('❌ Export file not found: database_export.json');
      console.log('Please run export-database.js first on your local machine.');
      process.exit(1);
    }

    const data = JSON.parse(fs.readFileSync(exportPath, 'utf-8'));

    console.log('📊 Data to import:');
    console.log(`   Users: ${data.users?.length || 0}`);
    console.log(`   Resorts: ${data.resorts?.length || 0}`);
    console.log(`   Rooms: ${data.rooms?.length || 0}`);
    console.log(`   Bookings: ${data.bookings?.length || 0}`);
    console.log(`   Room Pricing: ${data.roomPricing?.length || 0}`);
    console.log(`   Dining: ${data.dining?.length || 0}\n`);

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('🗑️  Clearing existing data...');
    await prisma.roomPricing.deleteMany();
    await prisma.bookingRoom.deleteMany();
    await prisma.payment.deleteMany();
    await prisma.booking.deleteMany();
    await prisma.room.deleteMany();
    await prisma.dining.deleteMany();
    await prisma.diningPageContent.deleteMany();
    await prisma.accommodationPageContent.deleteMany();
    await prisma.guestProfile.deleteMany();
    await prisma.staffProfile.deleteMany();
    await prisma.user.deleteMany();
    await prisma.resort.deleteMany();
    console.log('✅ Existing data cleared\n');

    // Import users (without nested relations first)
    console.log('👥 Importing users...');
    for (const user of data.users || []) {
      const { guestProfile, staffProfile, ...userData } = user;
      await prisma.user.create({ data: userData });
    }
    console.log(`✅ Imported ${data.users?.length || 0} users\n`);

    // Import resorts
    console.log('🏨 Importing resorts...');
    for (const resort of data.resorts || []) {
      await prisma.resort.create({ data: resort });
    }
    console.log(`✅ Imported ${data.resorts?.length || 0} resorts\n`);

    // Import rooms
    console.log('🛏️  Importing rooms...');
    for (const room of data.rooms || []) {
      await prisma.room.create({ data: room });
    }
    console.log(`✅ Imported ${data.rooms?.length || 0} rooms\n`);

    // Import room pricing
    console.log('💰 Importing room pricing...');
    for (const pricing of data.roomPricing || []) {
      await prisma.roomPricing.create({ data: pricing });
    }
    console.log(`✅ Imported ${data.roomPricing?.length || 0} pricing records\n`);

    // Import dining
    console.log('🍽️  Importing dining...');
    for (const dining of data.dining || []) {
      await prisma.dining.create({ data: dining });
    }
    console.log(`✅ Imported ${data.dining?.length || 0} dining records\n`);

    // Import dining page content
    if (data.diningPageContent?.length > 0) {
      console.log('📄 Importing dining page content...');
      for (const content of data.diningPageContent) {
        await prisma.diningPageContent.create({ data: content });
      }
      console.log(`✅ Imported ${data.diningPageContent.length} dining page content records\n`);
    }

    // Import accommodation page content
    if (data.accommodationPageContent?.length > 0) {
      console.log('📄 Importing accommodation page content...');
      for (const content of data.accommodationPageContent) {
        await prisma.accommodationPageContent.create({ data: content });
      }
      console.log(`✅ Imported ${data.accommodationPageContent.length} accommodation page content records\n`);
    }

    // Import bookings (without nested relations)
    console.log('📅 Importing bookings...');
    for (const booking of data.bookings || []) {
      const { rooms, payments, ...bookingData } = booking;
      await prisma.booking.create({ data: bookingData });
    }
    console.log(`✅ Imported ${data.bookings?.length || 0} bookings\n`);

    console.log('🎉 Database import completed successfully!\n');

  } catch (error) {
    console.error('❌ Import failed:', error);
    console.error('Error details:', error.message);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

importDatabase();
