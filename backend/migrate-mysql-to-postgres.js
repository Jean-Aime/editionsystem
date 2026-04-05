const mysql = require('mysql2/promise');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// MySQL connection
const mysqlConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'editionsystem'
};

async function migrate() {
  let mysqlConnection;
  
  try {
    console.log('🔄 Starting migration from MySQL to PostgreSQL...\n');

    // Connect to MySQL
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
          taxRate: resort.taxRate,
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

    // Migrate Rooms
    console.log('📊 Migrating rooms...');
    const [rooms] = await mysqlConnection.execute('SELECT * FROM rooms');
    for (const room of rooms) {
      await prisma.room.upsert({
        where: { id: room.id },
        update: {},
        create: {
          id: room.id,
          resortId: room.resortId,
          roomNumber: room.roomNumber || `ROOM-${room.id.substring(0, 8)}`,
          name: room.name,
          type: room.type,
          description: room.description,
          image: room.image || '',
          basePrice: parseFloat(room.basePrice),
          maxOccupancy: room.maxOccupancy,
          size: room.size ? room.size.toString() : null,
          bedType: room.bedType,
          view: room.view,
          amenities: room.amenities,
          images: room.images,
          isActive: Boolean(room.isActive),
          createdAt: room.createdAt,
          updatedAt: room.updatedAt,
        }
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
          guestId: booking.guestId,
          resortId: booking.resortId,
          checkIn: booking.checkIn,
          checkOut: booking.checkOut,
          adults: booking.adults,
          children: booking.children,
          totalAmount: parseFloat(booking.totalAmount),
          status: booking.status,
          specialRequests: booking.specialRequests,
          createdAt: booking.createdAt,
          updatedAt: booking.updatedAt,
        }
      });
    }
    console.log(`✅ Migrated ${bookings.length} bookings\n`);

    // Migrate Payments
    console.log('📊 Migrating payments...');
    const [payments] = await mysqlConnection.execute('SELECT * FROM payments');
    for (const payment of payments) {
      await prisma.payment.upsert({
        where: { id: payment.id },
        update: {},
        create: {
          id: payment.id,
          bookingId: payment.bookingId,
          amount: parseFloat(payment.amount),
          currency: payment.currency,
          method: payment.method,
          status: payment.status,
          transactionId: payment.transactionId,
          paidAt: payment.paidAt,
          createdAt: payment.createdAt,
          updatedAt: payment.updatedAt,
        }
      });
    }
    console.log(`✅ Migrated ${payments.length} payments\n`);

    // Migrate Dining Page Content
    console.log('📊 Migrating dining page content...');
    const [diningContent] = await mysqlConnection.execute('SELECT * FROM dining_page_content');
    for (const content of diningContent) {
      await prisma.diningPageContent.upsert({
        where: { id: content.id },
        update: {},
        create: {
          id: content.id,
          resortId: content.resortId,
          heroImage: content.heroImage,
          heroSubtitle: content.heroSubtitle,
          heroTitle: content.heroTitle,
          heroDescription: content.heroDescription,
          introHeading: content.introHeading,
          introDescription: content.introDescription,
          sectionType: content.sectionType,
          sectionHeading: content.sectionHeading,
          sectionSubtitle: content.sectionSubtitle,
          sectionText: content.sectionText,
          sectionImage: content.sectionImage,
          sortOrder: content.sortOrder || 0,
          isActive: Boolean(content.isActive),
          metadata: content.metadata,
          createdAt: content.createdAt,
          updatedAt: content.updatedAt,
        }
      });
    }
    console.log(`✅ Migrated ${diningContent.length} dining page content entries\n`);

    console.log('✅ Migration completed successfully!\n');
    console.log('📊 Summary:');
    console.log(`   - ${users.length} users`);
    console.log(`   - ${resorts.length} resorts`);
    console.log(`   - ${rooms.length} rooms`);
    console.log(`   - ${guestProfiles.length} guest profiles`);
    console.log(`   - ${bookings.length} bookings`);
    console.log(`   - ${payments.length} payments`);
    console.log(`   - ${diningContent.length} dining page content entries`);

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
