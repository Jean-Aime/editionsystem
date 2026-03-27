import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@editionsystem.com' },
    update: {},
    create: {
      email: 'admin@editionsystem.com',
      password: adminPassword,
      firstName: 'System',
      lastName: 'Administrator',
      phone: '+1234567890',
      role: 'SUPER_ADMIN',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create test guest user
  const guestPassword = await bcrypt.hash('guest123', 12);
  const guest = await prisma.user.upsert({
    where: { email: 'guest@example.com' },
    update: {},
    create: {
      email: 'guest@example.com',
      password: guestPassword,
      firstName: 'John',
      lastName: 'Doe',
      phone: '+1987654321',
      role: 'GUEST',
      guestProfile: {
        create: {
          nationality: 'United States',
          loyaltyPoints: 500,
          loyaltyTier: 'Gold',
        },
      },
    },
  });
  console.log('✅ Guest user created:', guest.email);

  // Create resorts
  const resortsData = [
    {
      slug: 'reethi-rah-maldives',
      name: 'Mpho Editions Reethi Rah',
      location: 'Maldives',
      country: 'Maldives',
      region: 'INDIAN OCEAN',
      category: 'ISLAND ESCAPE',
      description: 'Set across one of the largest private islands in the Maldives, this is a destination of incomparable beauty.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=420&fit=crop',
      city: 'North Malé Atoll',
      phone: '+960-664-8800',
      email: 'reservations@reethirah.com',
      taxRate: 12,
    },
    {
      slug: 'palmilla-mexico',
      name: 'Mpho Editions Palmilla',
      location: 'Los Cabos, Mexico',
      country: 'Mexico',
      region: 'AMERICAS',
      category: 'BEACHFRONT RESORT',
      description: 'Where the desert meets the sea on the southern tip of the Baja Peninsula.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=420&fit=crop',
      city: 'Los Cabos',
      phone: '+52-624-146-7000',
      email: 'reservations@palmilla.com',
      taxRate: 16,
    },
    {
      slug: 'cape-town',
      name: 'Mpho Editions Cape Town',
      location: 'Cape Town, South Africa',
      country: 'South Africa',
      region: 'AFRICA',
      category: 'CITY & NATURE',
      description: 'Nestled between Table Mountain and the sparkling waters of the Victoria & Alfred Waterfront.',
      image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&h=420&fit=crop',
      city: 'Cape Town',
      phone: '+27-21-431-5888',
      email: 'reservations@capetown.com',
      taxRate: 15,
    },
  ];

  for (const resortData of resortsData) {
    const resort = await prisma.resort.upsert({
      where: { slug: resortData.slug },
      update: {},
      create: resortData,
    });
    console.log('✅ Resort created:', resort.name);

    // Create rooms for each resort
    const roomsData = [
      {
        roomNumber: '101',
        name: 'Grand Water Villa',
        type: 'Villa',
        size: '241 sqm',
        description: 'An expansive sanctuary perched over the turquoise lagoon with a private infinity pool.',
        image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&h=500&fit=crop',
        maxAdults: 2,
        maxChildren: 2,
        maxOccupancy: 4,
        basePrice: 2450,
        singleOccupancyPrice: 1950,
        features: JSON.stringify(['Private Pool', 'Direct Lagoon Access', 'Dedicated Butler']),
        bedType: 'King',
        viewType: 'Ocean',
        floor: 1,
      },
      {
        roomNumber: '102',
        name: 'Beach Villa with Pool',
        type: 'Villa',
        size: '165 sqm',
        description: 'Nestled amidst lush tropical greenery with direct access to a secluded white sand beach.',
        image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=500&fit=crop',
        maxAdults: 2,
        maxChildren: 1,
        maxOccupancy: 3,
        basePrice: 1850,
        singleOccupancyPrice: 1450,
        features: JSON.stringify(['Private Garden', 'Outdoor Shower', 'Beach Access']),
        bedType: 'King',
        viewType: 'Beach',
        floor: 1,
      },
      {
        roomNumber: '201',
        name: 'Deluxe Suite',
        type: 'Suite',
        size: '120 sqm',
        description: 'Elegant suite with modern amenities and stunning views.',
        image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=600&fit=crop',
        maxAdults: 2,
        maxChildren: 1,
        maxOccupancy: 3,
        basePrice: 1200,
        singleOccupancyPrice: 950,
        features: JSON.stringify(['Balcony', 'Mini Bar', 'Smart TV']),
        bedType: 'Queen',
        viewType: 'Garden',
        floor: 2,
      },
    ];

    for (const roomData of roomsData) {
      await prisma.room.upsert({
        where: {
          resortId_roomNumber: {
            resortId: resort.id,
            roomNumber: roomData.roomNumber,
          },
        },
        update: {},
        create: {
          ...roomData,
          resortId: resort.id,
        },
      });
    }
    console.log(`✅ Created ${roomsData.length} rooms for ${resort.name}`);

    // Get all rooms for this resort to add calendar data
    const rooms = await prisma.room.findMany({
      where: { resortId: resort.id },
    });

    // Clear existing calendar data for fresh seed
    await prisma.roomPricing.deleteMany({
      where: { roomId: { in: rooms.map(r => r.id) } },
    });
    console.log(`✅ Cleared existing calendar data for ${resort.name}`);

    // Add blocked dates for first room (maintenance and private events)
    if (rooms[0]) {
      const today = new Date();
      
      // Block dates for maintenance (7 days starting 10 days from now)
      const maintenanceStart = new Date(today);
      maintenanceStart.setDate(today.getDate() + 10);
      
      for (let i = 0; i < 3; i++) {
        const blockDate = new Date(maintenanceStart);
        blockDate.setDate(maintenanceStart.getDate() + i);
        
        await prisma.roomPricing.create({
          data: {
            roomId: rooms[0].id,
            date: blockDate,
            singleOccupancy: 0,
            doubleOccupancy: 0,
            isAvailable: false,
            isBlocked: true,
            blockReason: 'Scheduled maintenance and deep cleaning',
          },
        });
      }
      console.log(`✅ Added maintenance block for ${rooms[0].name}`);

      // Block 2 days for private event
      const eventStart = new Date(today);
      eventStart.setDate(today.getDate() + 8);
      
      for (let i = 0; i < 2; i++) {
        const blockDate = new Date(eventStart);
        blockDate.setDate(eventStart.getDate() + i);
        
        await prisma.roomPricing.create({
          data: {
            roomId: rooms[0].id,
            date: blockDate,
            singleOccupancy: 0,
            doubleOccupancy: 0,
            isAvailable: false,
            isBlocked: true,
            blockReason: 'Reserved for private corporate event',
          },
        });
      }
      console.log(`✅ Added private event block for ${rooms[0].name}`);
    }

    // Add price overrides for second room (holiday season pricing)
    if (rooms[1]) {
      const today = new Date();
      
      // High season pricing (14 days starting 20 days from now)
      const highSeasonStart = new Date(today);
      highSeasonStart.setDate(today.getDate() + 20);
      
      for (let i = 0; i < 14; i++) {
        const priceDate = new Date(highSeasonStart);
        priceDate.setDate(highSeasonStart.getDate() + i);
        
        await prisma.roomPricing.create({
          data: {
            roomId: rooms[1].id,
            date: priceDate,
            singleOccupancy: 2000,
            doubleOccupancy: 2500, // Premium pricing for high season
            isAvailable: true,
            isBlocked: false,
          },
        });
      }
      console.log(`✅ Added high season pricing for ${rooms[1].name}`);

      // Special weekend pricing (2 weekends)
      const weekend1 = new Date(today);
      weekend1.setDate(today.getDate() + 5);
      
      for (let i = 0; i < 2; i++) {
        const priceDate = new Date(weekend1);
        priceDate.setDate(weekend1.getDate() + i);
        
        await prisma.roomPricing.create({
          data: {
            roomId: rooms[1].id,
            date: priceDate,
            singleOccupancy: 1800,
            doubleOccupancy: 2200, // Weekend premium
            isAvailable: true,
            isBlocked: false,
          },
        });
      }
      console.log(`✅ Added weekend pricing for ${rooms[1].name}`);
    }

    // Add mixed calendar data for third room
    if (rooms[2]) {
      const today = new Date();
      
      // Block 2 days for renovation
      const renovationStart = new Date(today);
      renovationStart.setDate(today.getDate() + 15);
      
      for (let i = 0; i < 2; i++) {
        const blockDate = new Date(renovationStart);
        blockDate.setDate(renovationStart.getDate() + i);
        
        await prisma.roomPricing.create({
          data: {
            roomId: rooms[2].id,
            date: blockDate,
            singleOccupancy: 0,
            doubleOccupancy: 0,
            isAvailable: false,
            isBlocked: true,
            blockReason: 'Bathroom renovation',
          },
        });
      }

      // Add promotional pricing (5 days starting 40 days from now)
      const promoStart = new Date(today);
      promoStart.setDate(today.getDate() + 40);
      
      for (let i = 0; i < 5; i++) {
        const priceDate = new Date(promoStart);
        priceDate.setDate(promoStart.getDate() + i);
        
        await prisma.roomPricing.create({
          data: {
            roomId: rooms[2].id,
            date: priceDate,
            singleOccupancy: 799,
            doubleOccupancy: 999, // Promotional discount
            isAvailable: true,
            isBlocked: false,
          },
        });
      }
      console.log(`✅ Added calendar data for ${rooms[2].name}`);
    }

    // Create dining options
    await prisma.dining.create({
      data: {
        resortId: resort.id,
        name: 'Botanica',
        type: 'Garden-to-Table',
        description: 'Organic cuisine served in a magical garden setting under the stars.',
        image: 'https://images.unsplash.com/photo-1550966842-2849a2830a28?w=600&h=400&fit=crop',
        cuisine: 'International',
      },
    });

    // Create experiences
    await prisma.experience.create({
      data: {
        resortId: resort.id,
        name: 'Spa Sanctuary',
        category: 'SPA',
        description: 'Ancient healing rituals meet modern therapies in sanctuaries of sublime serenity.',
        image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&h=600&fit=crop',
        duration: '90 minutes',
        price: 250,
      },
    });
  }

  // ============================================
  // CREATE BOOKINGS
  // ============================================
  console.log('\n📅 Creating bookings...');
  
  const allResorts = await prisma.resort.findMany({ include: { rooms: true } });
  const allUsers = await prisma.user.findMany({ where: { role: 'GUEST' } });
  
  if (allResorts.length > 0 && allResorts[0].rooms.length > 0 && allUsers.length > 0) {
    const today = new Date();
    
    // Booking 1: Confirmed booking (past check-in)
    const booking1CheckIn = new Date(today);
    booking1CheckIn.setDate(today.getDate() - 5);
    const booking1CheckOut = new Date(today);
    booking1CheckOut.setDate(today.getDate() - 2);
    
    const booking1 = await prisma.booking.create({
      data: {
        user: { connect: { id: allUsers[0].id } },
        resort: { connect: { id: allResorts[0].id } },
        bookingNumber: `BK${Date.now()}001`,
        checkInDate: booking1CheckIn,
        checkOutDate: booking1CheckOut,
        nights: 3,
        adults: 2,
        children: 0,
        subtotal: 7350,
        taxAmount: 0,
        totalAmount: 7350,
        status: 'CHECKED_OUT',
        specialRequests: 'Late checkout requested',
        rooms: {
          create: {
            roomId: allResorts[0].rooms[0].id,
            pricePerNight: 2450,
          },
        },
      },
    });
    console.log('✅ Booking 1 created (CHECKED_OUT)');

    // Booking 2: Current booking (checked in)
    const booking2CheckIn = new Date(today);
    booking2CheckIn.setDate(today.getDate() - 1);
    const booking2CheckOut = new Date(today);
    booking2CheckOut.setDate(today.getDate() + 3);
    
    const booking2 = await prisma.booking.create({
      data: {
        user: { connect: { id: allUsers[0].id } },
        resort: { connect: { id: allResorts[1].id } },
        bookingNumber: `BK${Date.now()}002`,
        checkInDate: booking2CheckIn,
        checkOutDate: booking2CheckOut,
        nights: 4,
        adults: 2,
        children: 1,
        subtotal: 7400,
        taxAmount: 0,
        totalAmount: 7400,
        status: 'CHECKED_IN',
        rooms: {
          create: {
            roomId: allResorts[1].rooms[0].id,
            pricePerNight: 1850,
          },
        },
      },
    });
    console.log('✅ Booking 2 created (CHECKED_IN)');

    // Booking 3: Future booking (confirmed)
    const booking3CheckIn = new Date(today);
    booking3CheckIn.setDate(today.getDate() + 14);
    const booking3CheckOut = new Date(today);
    booking3CheckOut.setDate(today.getDate() + 18);
    
    const booking3 = await prisma.booking.create({
      data: {
        user: { connect: { id: allUsers[0].id } },
        resort: { connect: { id: allResorts[2].id } },
        bookingNumber: `BK${Date.now()}003`,
        checkInDate: booking3CheckIn,
        checkOutDate: booking3CheckOut,
        nights: 4,
        adults: 2,
        children: 0,
        subtotal: 4800,
        taxAmount: 0,
        totalAmount: 4800,
        status: 'CONFIRMED',
        specialRequests: 'Honeymoon package, champagne on arrival',
        rooms: {
          create: {
            roomId: allResorts[2].rooms[0].id,
            pricePerNight: 1200,
          },
        },
      },
    });
    console.log('✅ Booking 3 created (CONFIRMED)');

    // ============================================
    // CREATE PAYMENTS
    // ============================================
    console.log('\n💳 Creating payments...');

    // Payment for booking 1 (completed)
    await prisma.payment.create({
      data: {
        userId: allUsers[0].id,
        bookingId: booking1.id,
        amount: 7350,
        currency: 'USD',
        status: 'COMPLETED',
        method: 'CREDIT_CARD',
        transactionId: `TXN${Date.now()}001`,
      },
    });

    // Payment for booking 2 (completed)
    await prisma.payment.create({
      data: {
        userId: allUsers[0].id,
        bookingId: booking2.id,
        amount: 7400,
        currency: 'USD',
        status: 'COMPLETED',
        method: 'DEBIT_CARD',
        transactionId: `TXN${Date.now()}002`,
      },
    });

    // Payment for booking 3 (pending)
    await prisma.payment.create({
      data: {
        userId: allUsers[0].id,
        bookingId: booking3.id,
        amount: 4800,
        currency: 'USD',
        status: 'PENDING',
        method: 'BANK_TRANSFER',
        transactionId: `TXN${Date.now()}003`,
      },
    });

    console.log('✅ Created 3 payments');
  }

  // ============================================
  // CREATE ARTICLES (JOURNAL)
  // ============================================
  console.log('\n📰 Creating journal articles...');

  await prisma.article.upsert({
    where: { slug: 'maldives-underwater-dining' },
    update: {},
    create: {
      slug: 'maldives-underwater-dining',
      title: 'Dining Beneath the Waves: The Maldives Underwater Experience',
      description: 'Discover the magic of dining surrounded by marine life in our exclusive underwater restaurant.',
      content: 'Imagine savoring exquisite cuisine while schools of tropical fish glide past panoramic windows. Our underwater dining experience in the Maldives offers an unforgettable journey into the depths of luxury. The restaurant, situated 5 meters below sea level, provides 180-degree views of the vibrant coral reef ecosystem. Chef Marcus brings together the finest local seafood with international culinary techniques, creating a menu that celebrates the ocean in every dish.',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&h=800&fit=crop',
      category: 'DINING',
      isPublished: true,
      publishedAt: new Date(),
    },
  });

  await prisma.article.upsert({
    where: { slug: 'wellness-retreat-cape-town' },
    update: {},
    create: {
      slug: 'wellness-retreat-cape-town',
      title: 'Mountain Serenity: Wellness Retreat at Edition Cape Town',
      description: 'Find balance and rejuvenation with our holistic wellness programs set against Table Mountain.',
      content: 'Nestled at the foot of Table Mountain, Edition Cape Town offers a transformative wellness experience that harmonizes body, mind, and spirit. Our spa sanctuary features ancient African healing rituals combined with modern therapeutic techniques. From sunrise yoga sessions overlooking the Atlantic to personalized meditation practices in our mountain-view pavilions, every element is designed to restore and revitalize. The wellness menu includes indigenous plant-based treatments, thermal experiences, and nutritional consultations with our resident naturopath.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&h=800&fit=crop',
      category: 'WELLNESS',
      isPublished: true,
      publishedAt: new Date(),
    },
  });

  await prisma.article.upsert({
    where: { slug: 'sustainable-luxury-practices' },
    update: {},
    create: {
      slug: 'sustainable-luxury-practices',
      title: 'Redefining Luxury: Our Commitment to Sustainable Hospitality',
      description: 'How Edition Hotels is leading the way in eco-conscious luxury travel.',
      content: 'Luxury and sustainability are no longer mutually exclusive. At Edition Hotels, we have pioneered innovative practices that minimize environmental impact while maximizing guest experience. Our resorts utilize solar energy, implement advanced water conservation systems, and source 80% of ingredients from local organic farms. We have eliminated single-use plastics, established coral restoration programs in the Maldives, and partner with local communities to preserve cultural heritage. This is luxury with purpose - where every stay contributes to the preservation of the destinations we call home.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&h=800&fit=crop',
      category: 'SUSTAINABILITY',
      isPublished: true,
      publishedAt: new Date(),
    },
  });

  await prisma.article.upsert({
    where: { slug: 'desert-meets-sea-cabo' },
    update: {},
    create: {
      slug: 'desert-meets-sea-cabo',
      title: 'Where Desert Meets Sea: Adventures in Los Cabos',
      description: 'Explore the unique landscape where the Baja desert cascades into the Pacific Ocean.',
      content: 'Los Cabos is a land of contrasts, where arid desert terrain meets the azure waters of the Pacific. Edition Palmilla serves as your gateway to extraordinary adventures. Embark on sunrise horseback rides through desert canyons, discover hidden beaches accessible only by kayak, or witness the annual gray whale migration. For the adventurous, we offer private yacht excursions to the iconic Arch of Cabo San Lucas, deep-sea fishing expeditions, and guided hikes through ancient rock formations. As evening falls, enjoy sunset cocktails on our clifftop terrace, where the desert sky ignites in shades of crimson and gold.',
      image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1200&h=800&fit=crop',
      category: 'EXPERIENCES',
      isPublished: true,
      publishedAt: new Date(),
    },
  });

  await prisma.article.upsert({
    where: { slug: 'art-culture-edition-hotels' },
    update: {},
    create: {
      slug: 'art-culture-edition-hotels',
      title: 'Curated Spaces: Art and Culture at Edition Hotels',
      description: 'Discover how local artists and artisans shape the unique character of each Edition property.',
      content: 'Every Edition hotel is a gallery of cultural expression, showcasing the work of local artists and master craftsmen. In Cape Town, our lobby features rotating exhibitions from emerging South African artists. The Maldives resort displays traditional lacquer work and intricate wood carvings created by island artisans. Los Cabos celebrates Mexican heritage through vibrant murals, handwoven textiles, and contemporary sculpture. We believe luxury is enriched by authenticity, and our partnerships with local creative communities ensure that each property tells a unique story while supporting cultural preservation.',
      image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=1200&h=800&fit=crop',
      category: 'CULTURE',
      isPublished: false,
    },
  });

  console.log('✅ Created 5 journal articles');

  console.log('\n✅ Database seeding completed successfully!');
  console.log('\n📊 Summary:');
  console.log('   - 2 Users (1 admin, 1 guest)');
  console.log('   - 3 Resorts');
  console.log('   - 9 Rooms (3 per resort)');
  console.log('   - Calendar data (pricing & availability blocks)');
  console.log('   - 3 Bookings');
  console.log('   - 3 Payments');
  console.log('   - 5 Journal Articles');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
