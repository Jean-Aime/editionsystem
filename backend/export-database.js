/**
 * Export local database data to JSON
 * This will export all data from your local PostgreSQL database
 */

const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function exportDatabase() {
  console.log('🔄 Starting database export...\n');

  try {
    // Export all data
    const data = {
      users: await prisma.user.findMany({
        include: {
          guestProfile: true,
          staffProfile: true
        }
      }),
      resorts: await prisma.resort.findMany(),
      rooms: await prisma.room.findMany(),
      bookings: await prisma.booking.findMany({
        include: {
          rooms: true,
          payments: true
        }
      }),
      roomPricing: await prisma.roomPricing.findMany(),
      dining: await prisma.dining.findMany(),
      diningPageContent: await prisma.diningPageContent.findMany(),
      accommodationPageContent: await prisma.accommodationPageContent.findMany(),
    };

    // Count records
    console.log('📊 Data Summary:');
    console.log(`   Users: ${data.users.length}`);
    console.log(`   Resorts: ${data.resorts.length}`);
    console.log(`   Rooms: ${data.rooms.length}`);
    console.log(`   Bookings: ${data.bookings.length}`);
    console.log(`   Room Pricing: ${data.roomPricing.length}`);
    console.log(`   Dining: ${data.dining.length}`);
    console.log(`   Dining Page Content: ${data.diningPageContent.length}`);
    console.log(`   Accommodation Page Content: ${data.accommodationPageContent.length}\n`);

    // Save to JSON file
    const exportPath = path.join(__dirname, 'database_export.json');
    fs.writeFileSync(exportPath, JSON.stringify(data, null, 2));

    console.log(`✅ Database exported successfully!`);
    console.log(`📁 File saved to: ${exportPath}\n`);
    console.log(`📦 File size: ${(fs.statSync(exportPath).size / 1024).toFixed(2)} KB\n`);

  } catch (error) {
    console.error('❌ Export failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

exportDatabase();
