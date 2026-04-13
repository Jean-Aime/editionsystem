/**
 * Import ONLY Gorillas-nest resort data to Render PostgreSQL
 * Run: npx ts-node prisma/importGorillasNest.ts
 */
import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

const RESORT_ID = '0f7589e9-3311-4aba-934b-0b17b850e8dd';

async function main() {
  const dataPath = path.join(__dirname, 'data.json');
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

  console.log('📥 Importing Gorillas-nest data to Render PostgreSQL...');

  // --- Resort ---
  const resort = data.resorts.find((r: any) => r.id === RESORT_ID);
  if (!resort) { console.error('❌ Resort not found in data.json'); process.exit(1); }
  await prisma.resort.upsert({ where: { id: resort.id }, update: resort, create: { ...resort, createdAt: new Date(resort.createdAt), updatedAt: new Date(resort.updatedAt) } });
  console.log(`✅ Resort: ${resort.name}`);

  // --- Rooms ---
  const rooms = data.rooms.filter((r: any) => r.resortId === RESORT_ID);
  for (const r of rooms) {
    await prisma.room.upsert({ where: { id: r.id }, update: {}, create: { ...r, createdAt: new Date(r.createdAt), updatedAt: new Date(r.updatedAt) } });
  }
  console.log(`✅ Rooms: ${rooms.length}`);

  // --- Room Pricing ---
  const roomIds = rooms.map((r: any) => r.id);
  const pricing = data.roomPricing.filter((p: any) => roomIds.includes(p.roomId));
  let pCount = 0;
  for (const p of pricing) {
    try {
      await prisma.roomPricing.upsert({ where: { id: p.id }, update: {}, create: { ...p, date: new Date(p.date), createdAt: new Date(p.createdAt), updatedAt: new Date(p.updatedAt) } });
      pCount++;
    } catch {}
  }
  console.log(`✅ Room Pricing: ${pCount}/${pricing.length}`);

  // --- Experiences ---
  const experiences = data.experiences.filter((e: any) => e.resortId === RESORT_ID);
  for (const e of experiences) {
    await prisma.experience.upsert({ where: { id: e.id }, update: {}, create: { ...e, createdAt: new Date(e.createdAt), updatedAt: new Date(e.updatedAt) } });
  }
  console.log(`✅ Experiences: ${experiences.length}`);

  // --- Admin Users (keep existing, add local admins) ---
  const admins = data.users.filter((u: any) => ['SUPER_ADMIN','ADMIN','MANAGER','FRONT_DESK'].includes(u.role));
  let uCount = 0;
  for (const u of admins) {
    try {
      await prisma.user.upsert({ where: { email: u.email }, update: {}, create: { ...u, createdAt: new Date(u.createdAt), updatedAt: new Date(u.updatedAt), lastLogin: u.lastLogin ? new Date(u.lastLogin) : null } });
      uCount++;
    } catch {}
  }
  console.log(`✅ Admin users: ${uCount}/${admins.length}`);

  // --- Bookings for this resort ---
  const resortRoomIds = new Set(roomIds);
  const bookingRoomsForResort = data.bookingRooms.filter((br: any) => resortRoomIds.has(br.roomId));
  const bookingIds = new Set(bookingRoomsForResort.map((br: any) => br.bookingId));
  const bookings = data.bookings.filter((b: any) => bookingIds.has(b.id));
  for (const b of bookings) {
    try {
      await prisma.booking.upsert({ where: { id: b.id }, update: {}, create: { ...b, checkInDate: new Date(b.checkInDate), checkOutDate: new Date(b.checkOutDate), createdAt: new Date(b.createdAt), updatedAt: new Date(b.updatedAt) } });
    } catch {}
  }
  for (const br of bookingRoomsForResort) {
    try { await prisma.bookingRoom.upsert({ where: { id: br.id }, update: {}, create: br }); } catch {}
  }
  console.log(`✅ Bookings: ${bookings.length}`);

  console.log('\n🎉 Gorillas-nest data imported successfully!');
}

main().catch(console.error).finally(() => prisma.$disconnect());
