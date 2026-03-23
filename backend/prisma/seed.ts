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
      await prisma.room.create({
        data: {
          ...roomData,
          resortId: resort.id,
        },
      });
    }
    console.log(`✅ Created ${roomsData.length} rooms for ${resort.name}`);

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
