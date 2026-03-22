export interface Suite {
  id: number
  name: string
  size: string
  description: string
  image: string
  features: string[]
}

export interface Dining {
  id: number
  name: string
  type: string
  description: string
  image: string
}

export interface Resort {
  id: number
  slug: string
  name: string
  location: string
  country: string
  region: string
  category: string
  description: string
  image: string
  pricePerNight: number
  availableRooms: number
  suites?: Suite[]
  dining?: Dining[]
  gallery?: string[]
  sustainabilityFocus?: string
}

export const resorts: Resort[] = [
  {
    id: 1,
    slug: 'reethi-rah-maldives',
    name: 'Mpho Editions Reethi Rah',
    location: 'Maldives',
    country: 'Maldives',
    region: 'INDIAN OCEAN',
    category: 'ISLAND ESCAPE',
    description:
      'Set across one of the largest private islands in the Maldives, this is a destination of incomparable beauty. With water villas floating above a crystal lagoon, the resort invites complete immersion in nature.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=420&fit=crop',
    pricePerNight: 2450,
    availableRooms: 12,
    gallery: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&h=600&fit=crop'
    ],
    sustainabilityFocus: 'Our coral nursery at Reethi Rah has successfully transplanted over 5,000 coral colonies back into the house reef, fostering a vibrant marine ecosystem.',
    suites: [
      {
        id: 1,
        name: 'Grand Water Villa',
        size: '241 sqm',
        description: 'An expansive sanctuary perched over the turquoise lagoon with a private infinity pool.',
        image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&h=500&fit=crop',
        features: ['Private Pool', 'Direct Lagoon Access', 'Dedicated Butler']
      },
      {
        id: 2,
        name: 'Beach Villa with Pool',
        size: '165 sqm',
        description: 'Nestled amidst lush tropical greenery with direct access to a secluded white sand beach.',
        image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=500&fit=crop',
        features: ['Private Garden', 'Outdoor Shower', 'Beach Access']
      }
    ],
    dining: [
      {
        id: 1,
        name: 'Botanica',
        type: 'Garden-to-Table',
        description: 'Organic cuisine served in a magical garden setting under the stars.',
        image: 'https://images.unsplash.com/photo-1550966842-2849a2830a28?w=600&h=400&fit=crop'
      },
      {
        id: 2,
        name: 'Reethi',
        type: 'Asian Fusion',
        description: 'A dramatic over-water setting offering a fusion of French, Asian and Italian flavours.',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop'
      }
    ]
  },
  {
    id: 2,
    slug: 'palmilla-mexico',
    name: 'Mpho Editions Palmilla',
    location: 'Los Cabos, Mexico',
    country: 'Mexico',
    region: 'AMERICAS',
    category: 'BEACHFRONT RESORT',
    description:
      'Where the desert meets the sea on the southern tip of the Baja Peninsula. This legendary resort combines Mexican heritage with modern luxury, offering a rare combination of Sea of Cortés adventure and Pacific Ocean serenity.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=420&fit=crop',
    pricePerNight: 1850,
    availableRooms: 8,
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop'
    ],
    sustainabilityFocus: 'Palmilla partners with local organic farms to source 90% of our produce, reducing carbon footprint while supporting the regional agricultural heritage.',
    suites: [
      {
        id: 1,
        name: 'Ocean Front Casita',
        size: '110 sqm',
        description: 'Traditional Mexican architecture meets modern luxury with breathtaking Sea of Cortés views.',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=500&fit=crop',
        features: ['Ocean View', 'Private Terrace', 'Tequila Welcome']
      }
    ],
    dining: [
      {
        id: 1,
        name: 'SEARED',
        type: 'Steakhouse',
        description: 'A sophisticated steakhouse by Michelin-starred Chef Jean-Georges Vongerichten.',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop'
      }
    ]
  },
  {
    id: 3,
    slug: 'cape-town',
    name: 'Mpho Editions Cape Town',
    location: 'Cape Town, South Africa',
    country: 'South Africa',
    region: 'AFRICA',
    category: 'CITY & NATURE',
    description:
      'Nestled between Table Mountain and the sparkling waters of the Victoria & Alfred Waterfront, this urban island resort offers a breathtaking blend of natural wonder, cultural richness and culinary excellence.',
    image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&h=420&fit=crop',
    pricePerNight: 1200,
    availableRooms: 15
  },
  {
    id: 4,
    slug: 'dubai-resort',
    name: 'Mpho Editions The Palm',
    location: 'Dubai, UAE',
    country: 'UAE',
    region: 'MIDDLE EAST',
    category: 'URBAN OASIS',
    description:
      'A refined resort of understated glamour, resting on the iconic Palm Jumeirah and fringed by its own private beach. Inspired by the colours and textures of the surrounding sea and sky.',
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=420&fit=crop',
    pricePerNight: 950,
    availableRooms: 20
  },
  {
    id: 5,
    slug: 'wolgan-valley',
    name: 'Mpho Editions Wolgan Valley',
    location: 'New South Wales, Australia',
    country: 'Australia',
    region: 'ASIA',
    category: 'WILDERNESS RETREAT',
    description:
      "A sanctuary of rare natural beauty cradled in a secluded valley of the Greater Blue Mountains. Mpho Editions Wolgan Valley is Australia's most acclaimed luxury heritage conservation resort.",
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&h=420&fit=crop',
    pricePerNight: 2100,
    availableRooms: 5
  },
  {
    id: 6,
    slug: 'hayman-island',
    name: 'InterContinental Hayman Island',
    location: 'Great Barrier Reef, Australia',
    country: 'Australia',
    region: 'ASIA',
    category: 'ISLAND ESCAPE',
    description:
      'Nestled in the heart of the Whitsundays, this legendary private island resort offers a retreat surrounded by the magical world of the Great Barrier Reef — a jewel of natural wonder.',
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&h=420&fit=crop',
    pricePerNight: 1400,
    availableRooms: 10
  },
  {
    id: 7,
    slug: 'desroches-island',
    name: 'Mpho Editions Desroches Island',
    location: 'Desroches, Seychelles',
    country: 'Seychelles',
    region: 'INDIAN OCEAN',
    category: 'ISLAND ESCAPE',
    description:
      'A rare and uninhabited island, unspoiled by time. Immerse yourself in 14km of powder-white beaches, crystal-clear waters and an extraordinary ecosystem of marine life and tropical greenery.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=420&fit=crop',
    pricePerNight: 2800,
    availableRooms: 4
  },
  {
    id: 8,
    slug: 'le-saint-geran',
    name: 'Mpho Editions Le Saint Géran',
    location: 'Belle Mare, Mauritius',
    country: 'Mauritius',
    region: 'INDIAN OCEAN',
    category: 'BEACHFRONT RESORT',
    description:
      'The iconic jewel of Mauritius, Le Saint Géran has enchanted guests for decades with its magnificent peninsula setting, legendary hospitality and the warm embrace of the Indian Ocean.',
    image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&h=420&fit=crop',
    pricePerNight: 1600,
    availableRooms: 18
  },
  {
    id: 9,
    slug: 'portonovi-montenegro',
    name: 'Mpho Editions Portonovi',
    location: 'Boka Bay, Montenegro',
    country: 'Montenegro',
    region: 'EUROPE',
    category: 'COASTAL HIDEAWAY',
    description:
      'Where the crystal waters of the Adriatic meet dramatic Balkan mountains. This jewel of the Adriatic sits on one of the most spectacular natural harbours in all of Europe.',
    image: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=600&h=420&fit=crop',
    pricePerNight: 1100,
    availableRooms: 25
  },
  {
    id: 10,
    slug: 'nyungwe-house',
    name: 'Mpho Editions Nyungwe House',
    location: 'Nyungwe, Rwanda',
    country: 'Rwanda',
    region: 'AFRICA',
    category: 'FOREST RETREAT',
    description:
      'Set amid ancient rainforest and rolling tea plantations at the edge of Nyungwe Forest National Park, this intimate lodge offers extraordinary access to one of Africa\'s most biodiverse landscapes.',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&h=420&fit=crop',
    pricePerNight: 1950,
    availableRooms: 6
  },
  {
    id: 11,
    slug: 'gorilla-nest',
    name: 'Mpho Editions Gorilla\'s Nest',
    location: 'Virunga Mountains, Rwanda',
    country: 'Rwanda',
    region: 'AFRICA',
    category: 'WILDLIFE SANCTUARY',
    description:
      'Nestled in the foothills of the Virunga Mountains and surrounded by the Volcanoes National Park, this exclusive sanctuary provides the world\'s most sought-after wildlife encounter.',
    image: 'https://images.unsplash.com/photo-1547483238-f400e65ccd56?w=600&h=420&fit=crop',
    pricePerNight: 2200,
    availableRooms: 4
  },
  {
    id: 12,
    slug: 'sifawy-boutique-hotel',
    name: 'Mpho Editions Aesthesis',
    location: 'Athens Riviera, Greece',
    country: 'Greece',
    region: 'EUROPE',
    category: 'COASTAL HIDEAWAY',
    description:
      'Where ancient mythology meets modern elegance along the beautiful Athens Riviera. Set across 72 acres of pristine forest and private beach, Aesthesis celebrates the light, culture and spirit of Greece.',
    image: 'https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?w=600&h=420&fit=crop',
    pricePerNight: 1350,
    availableRooms: 14
  },
  {
    id: 13,
    slug: 'mandarina-mexico',
    name: 'Mpho Editions Mandarina',
    location: 'Riviera Nayarit, Mexico',
    country: 'Mexico',
    region: 'AMERICAS',
    category: 'JUNGLE RETREAT',
    description:
      'An extraordinary resort rising from the lush jungle canopy above the pristine Nayarit coast. With cliffside villas and treehouses connected by forest walkways, this is nature luxury reimagined.',
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&h=420&fit=crop',
    pricePerNight: 2100,
    availableRooms: 7
  },
]

export const articles = [
  {
    id: 1,
    category: 'WELLNESS',
    title: 'Unwinding Curiously: What It Takes to Truly Unwind',
    description:
      'In an age of constant connectivity, true relaxation has become an art form. We explore the science and ritual of deep rest across our most celebrated wellness sanctuaries.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=560&fit=crop',
    readTime: '6 MIN READ',
    slug: '/journal/unwinding-curiously',
  },
  {
    id: 2,
    category: 'TRAVEL',
    title: 'Dreamlike Wilderness: Into the Heart of Africa',
    description:
      'From the primordial rainforests of Rwanda to the golden savannahs of East Africa, we journey through the continent\'s most extraordinary wild landscapes.',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&h=400&fit=crop',
    readTime: '8 MIN READ',
    slug: '/journal/dreamlike-wilderness-africa',
  },
  {
    id: 3,
    category: 'CULTURE',
    title: 'Dreaming Colours: A Journey Through the Soul of India',
    description:
      'India dazzles all the senses. Colour, aroma, sound, and taste converge in a country of extraordinary complexity. Here\'s how to experience it as an art form.',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&h=400&fit=crop',
    readTime: '5 MIN READ',
    slug: '/journal/dreaming-colours-india',
  },
  {
    id: 4,
    category: 'ADVENTURE',
    title: 'Fantastical Infinite Edges: Underwater Life',
    description:
      'Beneath the surface of our island waters lies an ecosystem of breathtaking diversity. Marine biologists and dive masters guide us into the deep unknown.',
    image: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?w=600&h=400&fit=crop',
    readTime: '7 MIN READ',
    slug: '/journal/underwater-life',
  },
  {
    id: 5,
    category: 'FOOD & DRINK',
    title: 'Diversity Underlines Living — Best Cuisine',
    description:
      'Our chefs draw on centuries of local culinary tradition, reimagining indigenous ingredients and techniques for the modern palate. A celebration of gastronomy.',
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=400&fit=crop',
    readTime: '4 MIN READ',
    slug: '/journal/best-cuisine',
  },
  {
    id: 6,
    category: 'WELLNESS',
    title: 'Fantastical Somewhere Just Away',
    description:
      'There are places where time moves differently. Where the air itself seems charged with possibility and the soul finds its natural rhythm. We found five of them.',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop',
    readTime: '5 MIN READ',
    slug: '/journal/somewhere-just-away',
  },
]

export const experiences = [
  {
    id: 1,
    title: 'SPA',
    description: 'Ancient healing rituals meet modern therapies in sanctuaries of sublime serenity.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&h=600&fit=crop',
    slug: '#',
  },
  {
    id: 2,
    title: 'REST',
    description: 'Sleep, restore and renew in some of the world\'s most extraordinary rooms and suites.',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=600&fit=crop',
    slug: '#',
  },
  {
    id: 3,
    title: 'CANVAS',
    description: 'Creative expression flourishes at the intersection of art, nature and cultural discovery.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500&h=600&fit=crop',
    slug: '#',
  },
  {
    id: 4,
    title: 'DISCOVER',
    description: 'Adventure begins at your doorstep — from ocean depths to mountain summits.',
    image: 'https://images.unsplash.com/photo-1682695794816-b60ce00fa33d?w=500&h=600&fit=crop',
    slug: '#',
  },
]