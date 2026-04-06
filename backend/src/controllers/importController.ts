import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

/**
 * Import database from exported JSON file
 * This endpoint will clear existing data and import fresh data
 */
export const importDatabase = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('🔄 Starting database import via API...');

    // Read the exported data file
    const exportPath = path.join(__dirname, '../../database_export.json');
    
    if (!fs.existsSync(exportPath)) {
      res.status(404).json({
        status: 'error',
        message: 'Export file not found. Please ensure database_export.json exists in backend folder.'
      });
      return;
    }

    const data = JSON.parse(fs.readFileSync(exportPath, 'utf-8'));

    console.log('📊 Data to import:');
    console.log(`   Users: ${data.users?.length || 0}`);
    console.log(`   Resorts: ${data.resorts?.length || 0}`);
    console.log(`   Rooms: ${data.rooms?.length || 0}`);
    console.log(`   Bookings: ${data.bookings?.length || 0}`);
    console.log(`   Room Pricing: ${data.roomPricing?.length || 0}`);

    // Clear existing data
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

    // Import users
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

    // Import bookings
    console.log('📅 Importing bookings...');
    for (const booking of data.bookings || []) {
      const { rooms, payments, ...bookingData } = booking;
      await prisma.booking.create({ data: bookingData });
    }
    console.log(`✅ Imported ${data.bookings?.length || 0} bookings\n`);

    // Update image URLs
    console.log('🖼️  Updating image URLs...');
    await prisma.resort.updateMany({
      where: { image: { startsWith: '/uploads/' } },
      data: { image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945' }
    });
    
    await prisma.room.updateMany({
      where: { image: { startsWith: '/uploads/' } },
      data: { image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32' }
    });
    console.log('✅ Image URLs updated\n');

    console.log('🎉 Database import completed successfully!');

    res.json({
      status: 'success',
      message: 'Database imported successfully',
      data: {
        users: data.users?.length || 0,
        resorts: data.resorts?.length || 0,
        rooms: data.rooms?.length || 0,
        bookings: data.bookings?.length || 0,
        roomPricing: data.roomPricing?.length || 0
      }
    });

  } catch (error: any) {
    console.error('❌ Import failed:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Database import failed'
    });
  } finally {
    await prisma.$disconnect();
  }
};

/**
 * Check current database status
 */
export const getDatabaseStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const stats = {
      users: await prisma.user.count(),
      resorts: await prisma.resort.count(),
      rooms: await prisma.room.count(),
      bookings: await prisma.booking.count(),
      roomPricing: await prisma.roomPricing.count(),
      dining: await prisma.dining.count(),
      diningPageContent: await prisma.diningPageContent.count(),
      accommodationPageContent: await prisma.accommodationPageContent.count()
    };

    res.json({
      status: 'success',
      data: stats
    });
  } catch (error: any) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};
