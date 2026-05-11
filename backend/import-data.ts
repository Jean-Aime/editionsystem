import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';

// Supabase database (session pooler for import)
const prismaSupabase = new PrismaClient({
  datasources: {
    db: {
      url: 'postgresql://postgres.nhmqquedjlpalpjoppbb:12%40Ubumwe34@aws-0-eu-west-1.pooler.supabase.com:5432/postgres'
    }
  }
});

async function importData() {
  console.log('\n🔍 Importing data to Supabase...\n');

  try {
    // Read exported data
    const dataFile = fs.readFileSync('data-export.json', 'utf-8');
    const data = JSON.parse(dataFile);

    console.log('📊 Data to import:');
    console.log(`   Users: ${data.users.length}`);
    console.log(`   Resorts: ${data.resorts.length}`);
    console.log(`   Rooms: ${data.rooms.length}`);
    console.log(`   Bookings: ${data.bookings.length}`);
    console.log(`   Experiences: ${data.experiences.length}`);
    console.log(`   Room Pricing: ${data.roomPricing.length}`);
    console.log(`   Accommodation Page Content: ${data.accommodationPageContent.length}\n`);

    // Import Users (without profiles)
    console.log('📥 Importing users...');
    const usersData = data.users.map(({ guestProfile, staffProfile, ...user }: any) => user);
    await prismaSupabase.user.createMany({
      data: usersData,
      skipDuplicates: true,
    });
    console.log(`✅ Imported ${data.users.length} users\n`);

    // Import Guest Profiles
    console.log('📥 Importing guest profiles...');
    const guestProfiles = data.users
      .filter((u: any) => u.guestProfile)
      .map((u: any) => u.guestProfile);
    if (guestProfiles.length > 0) {
      await prismaSupabase.guestProfile.createMany({
        data: guestProfiles,
        skipDuplicates: true,
      });
    }
    console.log(`✅ Imported ${guestProfiles.length} guest profiles\n`);

    // Import Resorts
    console.log('📥 Importing resorts...');
    await prismaSupabase.resort.createMany({
      data: data.resorts,
      skipDuplicates: true,
    });
    console.log(`✅ Imported ${data.resorts.length} resorts\n`);

    // Import Rooms
    console.log('📥 Importing rooms...');
    await prismaSupabase.room.createMany({
      data: data.rooms,
      skipDuplicates: true,
    });
    console.log(`✅ Imported ${data.rooms.length} rooms\n`);

    // Import Experiences (remove sections field if it doesn't exist)
    console.log('📥 Importing experiences...');
    const experiencesData = data.experiences.map(({ sections, ...exp }: any) => exp);
    await prismaSupabase.experience.createMany({
      data: experiencesData,
      skipDuplicates: true,
    });
    console.log(`✅ Imported ${data.experiences.length} experiences\n`);

    // Import Bookings
    console.log('📥 Importing bookings...');
    const bookingsData = data.bookings.map(({ rooms, ...booking }: any) => booking);
    await prismaSupabase.booking.createMany({
      data: bookingsData,
      skipDuplicates: true,
    });
    console.log(`✅ Imported ${data.bookings.length} bookings\n`);

    // Import Booking Rooms
    console.log('📥 Importing booking rooms...');
    const bookingRooms = data.bookings.flatMap((b: any) => b.rooms);
    if (bookingRooms.length > 0) {
      await prismaSupabase.bookingRoom.createMany({
        data: bookingRooms,
        skipDuplicates: true,
      });
    }
    console.log(`✅ Imported ${bookingRooms.length} booking rooms\n`);

    // Import Room Pricing (in batches)
    console.log('📥 Importing room pricing (this may take a while)...');
    const batchSize = 500;
    for (let i = 0; i < data.roomPricing.length; i += batchSize) {
      const batch = data.roomPricing.slice(i, i + batchSize);
      await prismaSupabase.roomPricing.createMany({
        data: batch,
        skipDuplicates: true,
      });
      console.log(`   Imported ${Math.min(i + batchSize, data.roomPricing.length)}/${data.roomPricing.length} room pricing records`);
    }
    console.log(`✅ Imported ${data.roomPricing.length} room pricing records\n`);

    // Import Accommodation Page Content
    console.log('📥 Importing accommodation page content...');
    if (data.accommodationPageContent.length > 0) {
      await prismaSupabase.accommodationPageContent.createMany({
        data: data.accommodationPageContent,
        skipDuplicates: true,
      });
    }
    console.log(`✅ Imported ${data.accommodationPageContent.length} accommodation page content\n`);

    console.log('╔═══════════════════════════════════════════════════════════╗');
    console.log('║                                                           ║');
    console.log('║   🎉 DATA MIGRATION COMPLETE!                             ║');
    console.log('║                                                           ║');
    console.log('╚═══════════════════════════════════════════════════════════╝\n');

    console.log('📊 Migration Summary:');
    console.log(`   ✅ Users: ${data.users.length}`);
    console.log(`   ✅ Guest Profiles: ${guestProfiles.length}`);
    console.log(`   ✅ Resorts: ${data.resorts.length}`);
    console.log(`   ✅ Rooms: ${data.rooms.length}`);
    console.log(`   ✅ Experiences: ${data.experiences.length}`);
    console.log(`   ✅ Bookings: ${data.bookings.length}`);
    console.log(`   ✅ Booking Rooms: ${bookingRooms.length}`);
    console.log(`   ✅ Room Pricing: ${data.roomPricing.length}`);
    console.log(`   ✅ Accommodation Content: ${data.accommodationPageContent.length}\n`);

  } catch (error: any) {
    console.error('❌ Import failed:', error.message);
    console.error(error);
  } finally {
    await prismaSupabase.$disconnect();
  }
}

importData();
