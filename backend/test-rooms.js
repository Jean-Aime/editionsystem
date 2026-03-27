const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkRooms() {
  try {
    console.log('\n🔍 Checking database for rooms...\n');
    
    const resorts = await prisma.resort.findMany({
      include: {
        rooms: {
          include: {
            pricing: {
              take: 5
            }
          }
        }
      }
    });

    console.log(`📊 Found ${resorts.length} resorts\n`);

    resorts.forEach(resort => {
      console.log(`🏨 Resort: ${resort.name}`);
      console.log(`   ID: ${resort.id}`);
      console.log(`   Rooms: ${resort.rooms.length}`);
      
      resort.rooms.forEach(room => {
        console.log(`   ├─ ${room.name} (${room.roomNumber})`);
        console.log(`   │  Base Price: $${room.basePrice}`);
        console.log(`   │  Single Occupancy: $${room.singleOccupancyPrice || 'Not set'}`);
        console.log(`   │  Max Adults: ${room.maxAdults}`);
        console.log(`   │  Active: ${room.isActive}`);
        console.log(`   │  Pricing entries: ${room.pricing.length}`);
      });
      console.log('');
    });

    await prisma.$disconnect();
  } catch (error) {
    console.error('❌ Error:', error);
    await prisma.$disconnect();
  }
}

checkRooms();
