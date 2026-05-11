import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';

// Local database
const prismaLocal = new PrismaClient({
  datasources: {
    db: {
      url: 'postgresql://postgres:BARIHUJE@localhost:5432/editionsystem'
    }
  }
});

async function exportData() {
  console.log('\n🔍 Exporting data from local database...\n');

  try {
    // Export all data
    const data = {
      users: await prismaLocal.user.findMany({
        include: {
          guestProfile: true,
          staffProfile: true,
        }
      }),
      resorts: await prismaLocal.resort.findMany(),
      rooms: await prismaLocal.room.findMany(),
      bookings: await prismaLocal.booking.findMany({
        include: {
          rooms: true,
        }
      }),
      experiences: await prismaLocal.experience.findMany(),
      dining: await prismaLocal.dining.findMany(),
      accommodations: await prismaLocal.accommodation.findMany(),
      resortPricing: await prismaLocal.resortPricing.findMany(),
      roomPricing: await prismaLocal.roomPricing.findMany(),
      diningPageContent: await prismaLocal.diningPageContent.findMany(),
      accommodationPageContent: await prismaLocal.accommodationPageContent.findMany(),
    };

    // Save to file
    fs.writeFileSync(
      'data-export.json',
      JSON.stringify(data, null, 2)
    );

    console.log('✅ Data exported successfully!\n');
    console.log('📊 Export Summary:');
    console.log(`   Users: ${data.users.length}`);
    console.log(`   Resorts: ${data.resorts.length}`);
    console.log(`   Rooms: ${data.rooms.length}`);
    console.log(`   Bookings: ${data.bookings.length}`);
    console.log(`   Experiences: ${data.experiences.length}`);
    console.log(`   Dining: ${data.dining.length}`);
    console.log(`   Accommodations: ${data.accommodations.length}`);
    console.log(`   Resort Pricing: ${data.resortPricing.length}`);
    console.log(`   Room Pricing: ${data.roomPricing.length}`);
    console.log(`   Dining Page Content: ${data.diningPageContent.length}`);
    console.log(`   Accommodation Page Content: ${data.accommodationPageContent.length}`);
    console.log('\n📁 Saved to: data-export.json\n');

  } catch (error: any) {
    console.error('❌ Export failed:', error.message);
  } finally {
    await prismaLocal.$disconnect();
  }
}

exportData();
