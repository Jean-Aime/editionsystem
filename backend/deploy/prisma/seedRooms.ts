import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seedRooms() {
  console.log('🏨 Seeding Rooms & Suites...');

  // Get all resorts
  const resorts = await prisma.resort.findMany();

  if (resorts.length === 0) {
    console.log('⚠️  No resorts found. Please seed resorts first.');
    return;
  }

  const roomsData = [];

  for (const resort of resorts) {
    console.log(`  Adding rooms for ${resort.name}...`);

    // Luxury Suite Types
    const suiteTypes = [
      {
        name: 'Ocean Villa',
        type: 'Villa',
        size: '241 sqm',
        description: 'An expansive beachfront villa with private infinity pool, direct ocean access, and panoramic views. Features include a spacious bedroom, separate living area, outdoor shower, and dedicated butler service.',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
        maxAdults: 2,
        maxChildren: 2,
        maxOccupancy: 4,
        basePrice: 1850,
        features: JSON.stringify(['Private Pool', 'Ocean View', 'Butler Service', 'Beach Access', 'Outdoor Shower', 'King Bed']),
        bedType: 'King',
        viewType: 'Ocean',
      },
      {
        name: 'Sunset Suite',
        type: 'Suite',
        size: '185 sqm',
        description: 'Perched on stilts over crystal-clear waters, this overwater suite offers uninterrupted sunset views. Includes glass floor panels, outdoor deck with daybed, and direct lagoon access via private steps.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
        maxAdults: 2,
        maxChildren: 1,
        maxOccupancy: 3,
        basePrice: 1450,
        features: JSON.stringify(['Overwater', 'Sunset View', 'Glass Floor', 'Private Deck', 'Lagoon Access', 'King Bed']),
        bedType: 'King',
        viewType: 'Sunset',
      },
      {
        name: 'Garden Pavilion',
        type: 'Pavilion',
        size: '156 sqm',
        description: 'Nestled within lush tropical gardens, this serene pavilion features a private courtyard, outdoor bathtub, and seamless indoor-outdoor living spaces. Perfect for those seeking tranquility and privacy.',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop',
        maxAdults: 2,
        maxChildren: 2,
        maxOccupancy: 4,
        basePrice: 1250,
        features: JSON.stringify(['Garden View', 'Private Courtyard', 'Outdoor Bathtub', 'Rain Shower', 'King Bed', 'Terrace']),
        bedType: 'King',
        viewType: 'Garden',
      },
      {
        name: 'Beach Residence',
        type: 'Residence',
        size: '320 sqm',
        description: 'An exclusive two-bedroom beachfront residence with private pool, outdoor dining pavilion, and dedicated living spaces. Ideal for families or groups seeking ultimate luxury and space.',
        image: 'https://images.unsplash.com/photo-1615460549969-36fa19521a4f?w=800&h=600&fit=crop',
        maxAdults: 4,
        maxChildren: 2,
        maxOccupancy: 6,
        basePrice: 2850,
        features: JSON.stringify(['2 Bedrooms', 'Private Pool', 'Beach Access', 'Butler Service', 'Outdoor Dining', 'Living Room', 'Kitchen']),
        bedType: 'King + Twin',
        viewType: 'Beach',
      },
      {
        name: 'Lagoon Suite',
        type: 'Suite',
        size: '142 sqm',
        description: 'Contemporary suite with floor-to-ceiling windows overlooking the turquoise lagoon. Features a spacious bathroom with soaking tub, separate shower, and private balcony with loungers.',
        image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&h=600&fit=crop',
        maxAdults: 2,
        maxChildren: 1,
        maxOccupancy: 3,
        basePrice: 1150,
        features: JSON.stringify(['Lagoon View', 'Balcony', 'Soaking Tub', 'Rain Shower', 'King Bed', 'Minibar']),
        bedType: 'King',
        viewType: 'Lagoon',
      },
      {
        name: 'Hillside Villa',
        type: 'Villa',
        size: '198 sqm',
        description: 'Elevated villa offering breathtaking panoramic views of the ocean and surrounding islands. Includes private infinity pool, outdoor sala, and spacious indoor-outdoor living areas.',
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
        maxAdults: 2,
        maxChildren: 2,
        maxOccupancy: 4,
        basePrice: 1650,
        features: JSON.stringify(['Private Pool', 'Panoramic View', 'Outdoor Sala', 'Infinity Pool', 'King Bed', 'Wine Cellar']),
        bedType: 'King',
        viewType: 'Panoramic',
      },
    ];

    // Create 3-5 rooms per resort (mix of different types)
    const numberOfRooms = Math.floor(Math.random() * 3) + 3; // 3-5 rooms
    const selectedSuites = suiteTypes.slice(0, numberOfRooms);

    for (let i = 0; i < selectedSuites.length; i++) {
      const suite = selectedSuites[i];
      roomsData.push({
        resortId: resort.id,
        roomNumber: `${(i + 1).toString().padStart(3, '0')}`,
        name: suite.name,
        type: suite.type,
        size: suite.size,
        description: suite.description,
        image: suite.image,
        maxAdults: suite.maxAdults,
        maxChildren: suite.maxChildren,
        maxOccupancy: suite.maxOccupancy,
        basePrice: suite.basePrice,
        features: suite.features,
        bedType: suite.bedType,
        viewType: suite.viewType,
        status: 'AVAILABLE',
        isActive: true,
      });
    }
  }

  // Bulk create all rooms
  const createdRooms = await prisma.room.createMany({
    data: roomsData,
    skipDuplicates: true,
  });

  console.log(`✅ Created ${createdRooms.count} rooms/suites`);

  // Display summary
  for (const resort of resorts) {
    const roomCount = await prisma.room.count({
      where: { resortId: resort.id },
    });
    console.log(`   ${resort.name}: ${roomCount} rooms`);
  }
}

async function seedDining() {
  console.log('\n🍽️  Seeding Dining Options...');

  const resorts = await prisma.resort.findMany();

  if (resorts.length === 0) {
    console.log('⚠️  No resorts found.');
    return;
  }

  const diningOptions = [
    {
      name: 'Aqua',
      type: 'Fine Dining',
      description: 'Overwater fine dining restaurant featuring contemporary Mediterranean cuisine with Asian influences. Enjoy sunset views while savoring expertly crafted dishes using locally sourced ingredients.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
    },
    {
      name: 'The Beach Grill',
      type: 'Casual Dining',
      description: 'Beachfront restaurant offering fresh seafood, grilled specialties, and international favorites. Dine with your toes in the sand under the stars.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
    },
    {
      name: 'Zen Garden',
      type: 'Japanese',
      description: 'Authentic Japanese restaurant featuring sushi, sashimi, and teppanyaki. Experience traditional kaiseki dining in an elegant garden setting.',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop',
    },
    {
      name: 'Sunset Bar',
      type: 'Bar & Lounge',
      description: 'Sophisticated cocktail bar with panoramic ocean views. Enjoy signature cocktails, premium spirits, and light bites as the sun sets over the horizon.',
      image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&h=600&fit=crop',
    },
  ];

  const diningData = [];

  for (const resort of resorts) {
    // Add 2-3 dining options per resort
    const numberOfDining = Math.floor(Math.random() * 2) + 2; // 2-3 options
    const selectedDining = diningOptions.slice(0, numberOfDining);

    for (const dining of selectedDining) {
      diningData.push({
        resortId: resort.id,
        ...dining,
        isActive: true,
      });
    }
  }

  const createdDining = await prisma.dining.createMany({
    data: diningData,
    skipDuplicates: true,
  });

  console.log(`✅ Created ${createdDining.count} dining options`);
}

async function seedExperiences() {
  console.log('\n🎯 Seeding Experiences...');

  const resorts = await prisma.resort.findMany();

  if (resorts.length === 0) {
    console.log('⚠️  No resorts found.');
    return;
  }

  const experienceOptions = [
    {
      name: 'Sunset Dolphin Cruise',
      category: 'Water Activities',
      description: 'Embark on a magical sunset cruise to spot playful dolphins in their natural habitat. Includes champagne and canapés as you watch the sun dip below the horizon.',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop',
    },
    {
      name: 'Private Island Picnic',
      category: 'Excursions',
      description: 'Escape to a secluded sandbank for an exclusive picnic experience. Enjoy gourmet cuisine, snorkeling, and complete privacy on your own private island.',
      image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&h=600&fit=crop',
    },
    {
      name: 'Spa Sanctuary',
      category: 'Wellness',
      description: 'Indulge in signature treatments inspired by ancient healing traditions. Our overwater spa offers holistic therapies using natural, locally sourced ingredients.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop',
    },
    {
      name: 'Scuba Diving Adventure',
      category: 'Water Sports',
      description: 'Explore vibrant coral reefs and encounter diverse marine life with our PADI-certified instructors. Suitable for beginners and experienced divers.',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop',
    },
    {
      name: 'Culinary Journey',
      category: 'Dining',
      description: 'Join our executive chef for a hands-on cooking class featuring local cuisine. Learn traditional techniques and enjoy your creations with wine pairings.',
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop',
    },
  ];

  const experienceData = [];

  for (const resort of resorts) {
    // Add 3-4 experiences per resort
    const numberOfExperiences = Math.floor(Math.random() * 2) + 3; // 3-4 experiences
    const selectedExperiences = experienceOptions.slice(0, numberOfExperiences);

    for (const experience of selectedExperiences) {
      experienceData.push({
        resortId: resort.id,
        ...experience,
        isActive: true,
      });
    }
  }

  const createdExperiences = await prisma.experience.createMany({
    data: experienceData,
    skipDuplicates: true,
  });

  console.log(`✅ Created ${createdExperiences.count} experiences`);
}

async function main() {
  try {
    await seedRooms();
    await seedDining();
    await seedExperiences();
    
    console.log('\n🎉 Room seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding rooms:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
