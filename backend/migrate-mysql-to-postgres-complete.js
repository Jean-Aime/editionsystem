const mysql = require('mysql2/promise');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const mysqlConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'editionsystem'
};

async function migrate() {
  let mysqlConnection;
  
  try {
    console.log('🔄 Starting complete migration from MySQL to PostgreSQL...\n');

    mysqlConnection = await mysql.createConnection(mysqlConfig);
    console.log('✅ Connected to MySQL database\n');

    // Migrate Users
    console.log('📊 Migrating users...');
    const [users] = await mysqlConnection.execute('SELECT * FROM users');
    for (const user of users) {
      await prisma.user.upsert({
        where: { id: user.id },
        update: {},
        create: {
          id: user.id,
          email: user.email,
          password: user.password,
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone,
          role: user.role,
          isActive: Boolean(user.isActive),
          lastLogin: user.lastLogin,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        }
      });
    }
    console.log(`✅ Migrated ${users.length} users\n`);

    // Migrate Resorts
    console.log('📊 Migrating resorts...');
    const [resorts] = await mysqlConnection.execute('SELECT * FROM resorts');
    for (const resort of resorts) {
      await prisma.resort.upsert({
        where: { id: resort.id },
        update: {},
        create: {
          id: resort.id,
          name: resort.name,
          slug: resort.slug,
          location: resort.location,
          country: resort.country,
          region: resort.region,
          category: resort.category,
          description: resort.description,
          image: resort.image,
          gallery: resort.gallery,
          amenities: resort.amenities,
          sustainabilityFocus: resort.sustainabilityFocus,
          address: resort.address,
          city: resort.city,
          postalCode: resort.postalCode,
          phone: resort.phone,
          email: resort.email,
          checkInTime: resort.checkInTime,
          checkOutTime: resort.checkOutTime,
          currency: resort.currency,
          taxRate: resort.taxRate ? resort.taxRate.toString() : '0',
          totalRooms: resort.totalRooms,
          isActive: Boolean(resort.isActive),
          heroTagline: resort.heroTagline,
          heroDescription: resort.heroDescription,
          experienceCard1Title: resort.experienceCard1Title,
          experienceCard1Description: resort.experienceCard1Description,
          experienceCard1Image: resort.experienceCard1Image,
          experienceCard1Cta: resort.experienceCard1Cta,
          experienceCard2Title: resort.experienceCard2Title,
          experienceCard2Description: resort.experienceCard2Description,
          experienceCard2Image: resort.experienceCard2Image,
          experienceCard2Cta: resort.experienceCard2Cta,
          experienceCard3Title: resort.experienceCard3Title,
          experienceCard3Description: resort.experienceCard3Description,
          experienceCard3Image: resort.experienceCard3Image,
          experienceCard3Cta: resort.experienceCard3Cta,
          featureSection1Heading: resort.featureSection1Heading,
          featureSection1Text: resort.featureSection1Text,
          featureSection1Image: resort.featureSection1Image,
          featureSection1Cta: resort.featureSection1Cta,
          featureSection2Heading: resort.featureSection2Heading,
          featureSection2Text: resort.featureSection2Text,
          featureSection2Image: resort.featureSection2Image,
          featureSection2Cta: resort.featureSection2Cta,
          createdAt: resort.createdAt,
          updatedAt: resort.updatedAt,
        }
      });
    }
    console.log(`✅ Migrated ${resorts.length} resorts\n`);

    // Migrate Rooms - handling MySQL specific fields
    console.log('📊 Migrating rooms...');
    const [rooms] = await mysqlConnection.execute('SELECT * FROM rooms');
    for (const room of rooms) {
      // Map MySQL fields to PostgreSQL schema
      const roomData = {
        id: room.id,
        resortId: room.resortId,
        roomNumber: room.roomNumber,
        name: room.name,
        type: room.type,
        description: room.description,
        image: room.image,
        basePrice: parseFloat(room.basePrice),
        maxOccupancy: room.maxOccupancy,
        maxAdults: room.maxAdults || 2,
        maxChildren: room.maxChildren || 2,
        size: room.size,
        bedType: room.bedType,
        viewType: room.viewType,
        features: room.features,
        floor: room.floor,
        status: room.status || 'AVAILABLE',
        singleOccupancyPrice: room.singleOccupancyPrice ? parseFloat(room.singleOccupancyPrice) : null,
        floorPlanUrl: room.floorPlanUrl,
        gallery: room.gallery,
        isActive: Boolean(room.isActive),
        createdAt: room.createdAt,
        updatedAt: room.updatedAt,
      };

      await prisma.room.upsert({
        where: { id: room.id },
        update: {},
        create: roomData
      });
    }
    console.log(`✅ Migrated ${rooms.length} rooms\n`);

    // Migrate Guest Profiles
    console.log('📊 Migrating guest profiles...');
    const [guestProfiles] = await mysqlConnection.execute('SELECT * FROM guest_profiles');
    for (const profile of guestProfiles) {
      await prisma.guestProfile.upsert({
        where: { id: profile.id },
        update: {},
        create: {
          id: profile.id,
          userId: profile.userId,
          dateOfBirth: profile.dateOfBirth,
          nationality: profile.nationality,
          passportNumber: profile.passportNumber,
          preferences: profile.preferences,
          dietaryRestrictions: profile.dietaryRestrictions,
          loyaltyPoints: profile.loyaltyPoints || 0,
          loyaltyTier: profile.loyaltyTier,
          createdAt: profile.createdAt,
          updatedAt: profile.updatedAt,
        }
      });
    }
    console.log(`✅ Migrated ${guestProfiles.length} guest profiles\n`);

    // Migrate Bookings
    console.log('📊 Migrating bookings...');
    const [bookings] = await mysqlConnection.execute('SELECT * FROM bookings');
    for (const booking of bookings) {
      await prisma.booking.upsert({
        where: { id: booking.id },
        update: {},
        create: {
          id: booking.id,
          bookingNumber: booking.bookingNumber,
          userId: booking.userId,
          resortId: booking.resortId,
          checkInDate: booking.checkInDate,
          checkOutDate: booking.checkOutDate,
          nights: booking.nights,
          adults: booking.adults,
          children: booking.children,
          subtotal: parseFloat(booking.subtotal),
          taxAmount: parseFloat(booking.taxAmount),
          discountAmount: parseFloat(booking.discountAmount),
          totalAmount: parseFloat(booking.totalAmount),
          status: booking.status,
          source: booking.source,
          specialRequests: booking.specialRequests,
          notes: booking.notes,
          confirmedAt: booking.confirmedAt,
          checkedInAt: booking.checkedInAt,
          checkedOutAt: booking.checkedOutAt,
          cancelledAt: booking.cancelledAt,
          createdAt: booking.createdAt,
          updatedAt: booking.updatedAt,
        }
      });
    }
    console.log(`✅ Migrated ${bookings.length} bookings\n`);

    // Migrate Booking Rooms
    console.log('📊 Migrating booking rooms...');
    const [bookingRooms] = await mysqlConnection.execute('SELECT * FROM booking_rooms');
    for (const br of bookingRooms) {
      await prisma.bookingRoom.upsert({
        where: { id: br.id },
        update: {},
        create: {
          id: br.id,
          bookingId: br.bookingId,
          roomId: br.roomId,
          pricePerNight: parseFloat(br.price || br.pricePerNight || 0),
          createdAt: br.createdAt,
        }
      });
    }
    console.log(`✅ Migrated ${bookingRooms.length} booking rooms\n`);

    // Migrate Payments
    console.log('📊 Migrating payments...');
    const [payments] = await mysqlConnection.execute(`
      SELECT p.*, b.userId 
      FROM payments p 
      LEFT JOIN bookings b ON p.bookingId = b.id
    `);
    for (const payment of payments) {
      if (!payment.userId) continue; // Skip if no user found
      
      await prisma.payment.upsert({
        where: { id: payment.id },
        update: {},
        create: {
          id: payment.id,
          bookingId: payment.bookingId,
          userId: payment.userId,
          amount: parseFloat(payment.amount),
          currency: payment.currency || 'USD',
          method: payment.method,
          status: payment.status,
          transactionId: payment.transactionId,
          createdAt: payment.createdAt,
          updatedAt: payment.updatedAt,
        }
      });
    }
    console.log(`✅ Migrated ${payments.length} payments\n`);

    // Migrate Articles (Journal)
    console.log('📊 Migrating articles...');
    const [articles] = await mysqlConnection.execute('SELECT * FROM articles');
    for (const article of articles) {
      await prisma.article.upsert({
        where: { id: article.id },
        update: {},
        create: {
          id: article.id,
          title: article.title,
          slug: article.slug,
          description: article.excerpt || article.description || '',
          image: article.featuredImage || article.image || '',
          excerpt: article.excerpt,
          content: article.content,
          featuredImage: article.featuredImage,
          category: article.category,
          tags: article.tags,
          authorId: article.authorId,
          isPublished: Boolean(article.isPublished),
          publishedAt: article.publishedAt,
          createdAt: article.createdAt,
          updatedAt: article.updatedAt,
        }
      });
    }
    console.log(`✅ Migrated ${articles.length} articles\n`);

    console.log('✅ Migration completed successfully!\n');
    console.log('📊 Summary:');
    console.log(`   - ${users.length} users`);
    console.log(`   - ${resorts.length} resorts`);
    console.log(`   - ${rooms.length} rooms`);
    console.log(`   - ${guestProfiles.length} guest profiles`);
    console.log(`   - ${bookings.length} bookings`);
    console.log(`   - ${bookingRooms.length} booking rooms`);
    console.log(`   - ${payments.length} payments`);
    console.log(`   - ${articles.length} articles`);

  } catch (error) {
    console.error('❌ Migration error:', error);
    throw error;
  } finally {
    if (mysqlConnection) {
      await mysqlConnection.end();
    }
    await prisma.$disconnect();
  }
}

migrate();
