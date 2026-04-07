/**
 * Populate room pricing for all active rooms
 * This ensures rooms show up in availability checks
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function populateRoomPricing() {
  console.log('🔄 Starting room pricing population...\n');

  try {
    // Get all active rooms
    const rooms = await prisma.room.findMany({
      where: { isActive: true },
      select: {
        id: true,
        name: true,
        basePrice: true,
        singleOccupancyPrice: true,
        resortId: true
      }
    });

    console.log(`📊 Found ${rooms.length} active rooms\n`);

    // Generate dates for next 365 days
    const startDate = new Date();
    startDate.setHours(0, 0, 0, 0);
    const dates = [];
    
    for (let i = 0; i < 365; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      dates.push(date);
    }

    console.log(`📅 Generating pricing for ${dates.length} days\n`);

    let created = 0;
    let updated = 0;
    let skipped = 0;

    for (const room of rooms) {
      console.log(`🛏️  Processing: ${room.name}`);
      
      const basePrice = parseFloat(room.basePrice.toString());
      const singlePrice = room.singleOccupancyPrice 
        ? parseFloat(room.singleOccupancyPrice.toString())
        : basePrice * 0.8;

      for (const date of dates) {
        // Check if pricing already exists
        const existing = await prisma.roomPricing.findFirst({
          where: {
            roomId: room.id,
            date: date
          }
        });

        if (existing) {
          // Update existing pricing
          await prisma.roomPricing.update({
            where: { id: existing.id },
            data: {
              singleOccupancy: singlePrice,
              doubleOccupancy: basePrice,
              isAvailable: true,
              isBlocked: false
            }
          });
          updated++;
        } else {
          // Create new pricing
          await prisma.roomPricing.create({
            data: {
              roomId: room.id,
              date: date,
              singleOccupancy: singlePrice,
              doubleOccupancy: basePrice,
              isAvailable: true,
              isBlocked: false
            }
          });
          created++;
        }
      }

      console.log(`   ✅ Completed ${room.name}`);
    }

    console.log('\n📊 Summary:');
    console.log(`   Created: ${created} pricing records`);
    console.log(`   Updated: ${updated} pricing records`);
    console.log(`   Total rooms: ${rooms.length}`);
    console.log(`   Days covered: ${dates.length}`);
    console.log('\n🎉 Room pricing population completed successfully!');

  } catch (error) {
    console.error('❌ Error populating pricing:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

populateRoomPricing();
