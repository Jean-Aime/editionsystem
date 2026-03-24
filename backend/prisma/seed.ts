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
    await prisma.roomAvailability.deleteMany({
      where: { roomId: { in: rooms.map(r => r.id) } },
    });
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
      
      for (let i = 0; i < 7; i++) {
        const blockDate = new Date(maintenanceStart);
        blockDate.setDate(maintenanceStart.getDate() + i);
        
        await prisma.roomAvailability.create({
          data: {
            roomId: rooms[0].id,
            date: blockDate,
            isAvailable: false,
            reason: 'Scheduled maintenance and deep cleaning',
            blockType: 'MAINTENANCE',
          },
        });
      }
      console.log(`✅ Added maintenance block for ${rooms[0].name}`);

      // Block dates for private event (3 days starting 30 days from now)
      const eventStart = new Date(today);
      eventStart.setDate(today.getDate() + 30);
      
      for (let i = 0; i < 3; i++) {
        const blockDate = new Date(eventStart);
        blockDate.setDate(eventStart.getDate() + i);
        
        await prisma.roomAvailability.create({
          data: {
            roomId: rooms[0].id,
            date: blockDate,
            isAvailable: false,
            reason: 'Reserved for private corporate event',
            blockType: 'BLOCKED',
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
            price: 2500, // Premium pricing for high season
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
            price: 2200, // Weekend premium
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
        
        await prisma.roomAvailability.create({
          data: {
            roomId: rooms[2].id,
            date: blockDate,
            isAvailable: false,
            reason: 'Bathroom renovation',
            blockType: 'MAINTENANCE',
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
            price: 999, // Promotional discount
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

  console.log('✅ Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
