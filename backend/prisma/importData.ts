/**
 * Import data from data.json into the TARGET database (Render PostgreSQL)
 * Run: DATABASE_URL="<render_external_url>" npx ts-node prisma/importData.ts
 */
import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  const dataPath = path.join(__dirname, 'data.json');
  if (!fs.existsSync(dataPath)) {
    console.error('❌ data.json not found. Run exportData.ts first.');
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  console.log('📥 Importing data into Render PostgreSQL...');
  console.log('📡 Target:', process.env.DATABASE_URL?.split('@')[1]?.split('/')[0] || 'unknown host');

  // Users (skip if already exists)
  let userCount = 0;
  for (const u of data.users) {
    try {
      await prisma.user.upsert({ where: { id: u.id }, update: {}, create: { ...u, createdAt: new Date(u.createdAt), updatedAt: new Date(u.updatedAt), lastLogin: u.lastLogin ? new Date(u.lastLogin) : null } });
      userCount++;
    } catch {}
  }
  console.log(`✅ Users: ${userCount}/${data.users.length}`);

  // Resorts
  let resortCount = 0;
  for (const r of data.resorts) {
    try {
      await prisma.resort.upsert({ where: { id: r.id }, update: {}, create: { ...r, createdAt: new Date(r.createdAt), updatedAt: new Date(r.updatedAt) } });
      resortCount++;
    } catch {}
  }
  console.log(`✅ Resorts: ${resortCount}/${data.resorts.length}`);

  // Rooms
  let roomCount = 0;
  for (const r of data.rooms) {
    try {
      await prisma.room.upsert({ where: { id: r.id }, update: {}, create: { ...r, createdAt: new Date(r.createdAt), updatedAt: new Date(r.updatedAt) } });
      roomCount++;
    } catch {}
  }
  console.log(`✅ Rooms: ${roomCount}/${data.rooms.length}`);

  // Room Pricing
  let pricingCount = 0;
  for (const p of data.roomPricing) {
    try {
      await prisma.roomPricing.upsert({ where: { id: p.id }, update: {}, create: { ...p, date: new Date(p.date), createdAt: new Date(p.createdAt), updatedAt: new Date(p.updatedAt) } });
      pricingCount++;
    } catch {}
  }
  console.log(`✅ Room Pricing: ${pricingCount}/${data.roomPricing.length}`);

  // Experiences
  let expCount = 0;
  for (const e of data.experiences) {
    try {
      await prisma.experience.upsert({ where: { id: e.id }, update: {}, create: { ...e, createdAt: new Date(e.createdAt), updatedAt: new Date(e.updatedAt) } });
      expCount++;
    } catch {}
  }
  console.log(`✅ Experiences: ${expCount}/${data.experiences.length}`);

  // Bookings
  let bookingCount = 0;
  for (const b of data.bookings) {
    try {
      await prisma.booking.upsert({ where: { id: b.id }, update: {}, create: { ...b, checkInDate: new Date(b.checkInDate), checkOutDate: new Date(b.checkOutDate), createdAt: new Date(b.createdAt), updatedAt: new Date(b.updatedAt) } });
      bookingCount++;
    } catch {}
  }
  console.log(`✅ Bookings: ${bookingCount}/${data.bookings.length}`);

  // Booking Rooms
  let brCount = 0;
  for (const br of data.bookingRooms) {
    try {
      await prisma.bookingRoom.upsert({ where: { id: br.id }, update: {}, create: { ...br } });
      brCount++;
    } catch {}
  }
  console.log(`✅ Booking Rooms: ${brCount}/${data.bookingRooms.length}`);

  // Payments
  let payCount = 0;
  for (const p of data.payments) {
    try {
      await prisma.payment.upsert({ where: { id: p.id }, update: {}, create: { ...p, createdAt: new Date(p.createdAt), updatedAt: new Date(p.updatedAt) } });
      payCount++;
    } catch {}
  }
  console.log(`✅ Payments: ${payCount}/${data.payments.length}`);

  // Accommodation Page Content
  let accCount = 0;
  for (const a of data.accommodationPageContent) {
    try {
      await prisma.accommodationPageContent.upsert({ where: { id: a.id }, update: {}, create: { ...a, createdAt: new Date(a.createdAt), updatedAt: new Date(a.updatedAt) } });
      accCount++;
    } catch {}
  }
  console.log(`✅ Accommodation Page Content: ${accCount}/${data.accommodationPageContent.length}`);

  // Dining Page Content
  let diningCount = 0;
  for (const d of data.diningPageContent) {
    try {
      await prisma.diningPageContent.upsert({ where: { id: d.id }, update: {}, create: { ...d, createdAt: new Date(d.createdAt), updatedAt: new Date(d.updatedAt) } });
      diningCount++;
    } catch {}
  }
  console.log(`✅ Dining Page Content: ${diningCount}/${data.diningPageContent.length}`);

  console.log('\n🎉 Import complete!');
}

main().catch(console.error).finally(() => prisma.$disconnect());
