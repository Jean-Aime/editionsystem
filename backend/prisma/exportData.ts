/**
 * Export all data from LOCAL database to data.json
 * Run: npx ts-node prisma/exportData.ts
 * Make sure .env has your LOCAL DATABASE_URL before running
 */
import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  console.log('📤 Exporting data from local database...');
  console.log('📡 Connected to:', process.env.DATABASE_URL?.split('@')[1]?.split('/')[0] || 'unknown host');

  const [users, resorts, rooms, roomPricing, experiences, bookings, bookingRooms, payments, accommodationPageContent, diningPageContent] = await Promise.all([
    prisma.user.findMany(),
    prisma.resort.findMany(),
    prisma.room.findMany(),
    prisma.roomPricing.findMany(),
    prisma.experience.findMany(),
    prisma.booking.findMany(),
    prisma.bookingRoom.findMany(),
    prisma.payment.findMany(),
    prisma.accommodationPageContent.findMany(),
    prisma.diningPageContent.findMany(),
  ]);

  const data = { users, resorts, rooms, roomPricing, experiences, bookings, bookingRooms, payments, accommodationPageContent, diningPageContent };

  const outPath = path.join(__dirname, 'data.json');
  fs.writeFileSync(outPath, JSON.stringify(data, null, 2));

  console.log('\n✅ Export complete → prisma/data.json');
  console.log(`   users: ${users.length}`);
  console.log(`   resorts: ${resorts.length}`);
  console.log(`   rooms: ${rooms.length}`);
  console.log(`   roomPricing: ${roomPricing.length}`);
  console.log(`   experiences: ${experiences.length}`);
  console.log(`   bookings: ${bookings.length}`);
  console.log(`   payments: ${payments.length}`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
