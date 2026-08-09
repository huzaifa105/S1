import { Fragrance } from '../types';

export const FRAGRANCES: Fragrance[] = [
  {
    id: 'midnight-veil',
    slug: 'midnight-veil',
    name: 'MIDNIGHT VEIL',
    family: 'Woody Amber',
    profile: 'Dark, warm, refined',
    shortDescription: 'A captivating nocturnal bouquet anchored by smoked cedar and golden resin.',
    fullDescription: 'Midnight Veil opens with luminous bergamot and cracked black pepper before sinking into a heart of smoked cedarwood and sacred incense. A deep amber and skin-musk base lingers like lingering starlight.',
    notes: {
      top: ['Bergamot', 'Black Pepper', 'Cardamom Pod'],
      heart: ['Cedarwood', 'Incense', 'Smoked Birch'],
      base: ['Amber', 'Musk', 'Vetiver Root']
    },
    character: {
      freshness: 3,
      warmth: 9,
      intensity: 8,
      dayVsNight: 9
    },
    gender: 'Unisex',
    priceFullSize: 98,
    discoverySize: '8 mL',
    rating: 4.8,
    reviewCount: 142,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=1000',
    secondaryImage: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=1000',
    lifestyleImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1000',
    isBestSeller: true,
    highlights: [
      'Overnight longevity with 12+ hour staying power',
      'Hand-finished obsidian chrome cap glass bottle',
      'Distilled with ethically harvested French oakmoss'
    ],
    recommendedFor: ['Evening occasions', 'Chilly autumn nights', 'Statement signature scent']
  },
  {
    id: 'silver-cedar',
    slug: 'silver-cedar',
    name: 'SILVER CEDAR',
    family: 'Woody Fresh',
    profile: 'Crisp woods with mineral freshness',
    shortDescription: 'Alpine timber infused with mineral accords and cold mountain air.',
    fullDescription: 'Silver Cedar evokes towering alpine trees dusted with winter morning air. Sharp grapefruit and juniper berries yield to violet leaf and mountain cedarwood, grounded in clean vetiver.',
    notes: {
      top: ['Grapefruit', 'Juniper', 'Frosted Mint'],
      heart: ['Cedar', 'Violet Leaf', 'Mineral Salt'],
      base: ['Vetiver', 'White Musk', 'Dry Pine']
    },
    character: {
      freshness: 8,
      warmth: 4,
      intensity: 6,
      dayVsNight: 3
    },
    gender: 'Unisex',
    priceFullSize: 92,
    discoverySize: '8 mL',
    rating: 4.7,
    reviewCount: 98,
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=1000',
    secondaryImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=1000',
    lifestyleImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1000',
    highlights: [
      'Ultra-refreshing mineral accords',
      'Architectural silver aesthetics',
      'Ideal everyday professional scent'
    ],
    recommendedFor: ['Daily wear', 'Business meetings', 'Spring & Summer outdoors']
  },
  {
    id: 'noir-reserve',
    slug: 'noir-reserve',
    name: 'NOIR RESERVE',
    family: 'Warm & Spicy',
    profile: 'Deep, smooth and evening-focused',
    shortDescription: 'Velvety tobacco leaves steeped in rich cardamom and roasted tonka.',
    fullDescription: 'Noir Reserve is an intimate, luxurious study in darkness and warmth. Sweet green cardamom and ripe mandarin orange transition into dry tobacco leaf, cinnamon bark, and creamy amberwood.',
    notes: {
      top: ['Cardamom', 'Mandarin', 'Clary Sage'],
      heart: ['Tobacco Leaf', 'Cinnamon', 'Cacao Bean'],
      base: ['Tonka', 'Amberwood', 'Bourbon Vanilla']
    },
    character: {
      freshness: 2,
      warmth: 10,
      intensity: 9,
      dayVsNight: 10
    },
    gender: 'Unisex',
    priceFullSize: 105,
    discoverySize: '8 mL',
    rating: 4.9,
    reviewCount: 215,
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=1000',
    secondaryImage: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=1000',
    lifestyleImage: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=1000',
    isBestSeller: true,
    highlights: [
      'Private reserve barrel-aged accords',
      'Enveloping projection with luxurious trail',
      'Consistently rated 5 stars by fragrance connoisseurs'
    ],
    recommendedFor: ['Formal gala dinners', 'Winter dates', 'Intimate lounge settings']
  },
  {
    id: 'coastline',
    slug: 'coastline',
    name: 'COASTLINE',
    family: 'Fresh / Aquatic',
    profile: 'Clean, airy and effortless',
    shortDescription: 'Pacific breeze infused with sun-bleached driftwood and wild sage.',
    fullDescription: 'Coastline captures the expansive freedom of rugged ocean cliffs. Bright Italian lemon and salty marine accord mingle with wild purple sage, crisp lavender, and sun-bathed coastal driftwood.',
    notes: {
      top: ['Lemon', 'Marine Accord', 'Seawater'],
      heart: ['Sage', 'Lavender', 'Sea Salt'],
      base: ['Driftwood', 'Musk', 'Ambergris']
    },
    character: {
      freshness: 10,
      warmth: 2,
      intensity: 5,
      dayVsNight: 2
    },
    gender: 'Unisex',
    priceFullSize: 88,
    discoverySize: '8 mL',
    rating: 4.6,
    reviewCount: 110,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=1000',
    secondaryImage: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=1000',
    lifestyleImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000',
    highlights: [
      'Pure ozonic coastal extraction',
      'Invigorating morning ritual',
      'Light and oceanic without synthetic harshness'
    ],
    recommendedFor: ['Warm summer days', 'Post-workout refresh', 'Casual weekend escapes']
  },
  {
    id: 'saffron-noir',
    slug: 'saffron-noir',
    name: 'SAFFRON NOIR',
    family: 'Amber Spicy',
    profile: 'Rich, textured and distinctive',
    shortDescription: 'Rare golden saffron layered over supple suede and dark rosewood.',
    fullDescription: 'Saffron Noir is a opulent masterpiece woven with ancient spices. Crimson saffron threads and fiery pink pepper pave the way for a heart of soft black suede, damask rose, and polished cedar resin.',
    notes: {
      top: ['Saffron', 'Pink Pepper', 'Incense'],
      heart: ['Rosewood', 'Suede Accord', 'Black Rose'],
      base: ['Amber', 'Cedar', 'Labdanum']
    },
    character: {
      freshness: 3,
      warmth: 9,
      intensity: 9,
      dayVsNight: 8
    },
    gender: 'Unisex',
    priceFullSize: 110,
    discoverySize: '8 mL',
    rating: 4.9,
    reviewCount: 176,
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=1000',
    secondaryImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=1000',
    lifestyleImage: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?auto=format&fit=crop&q=80&w=1000',
    isBestSeller: true,
    highlights: [
      'Infused with Iranian red gold saffron',
      'Rich leather and suede trail',
      'Unforgettable magnetic presence'
    ],
    recommendedFor: ['Nighttime galas', 'Cold weather', 'High-impact personal statements']
  },
  {
    id: 'white-fig',
    slug: 'white-fig',
    name: 'WHITE FIG',
    family: 'Green / Woody',
    profile: 'Creamy green freshness',
    shortDescription: 'Crushed fig leaf, ripe Mediterranean fruit and blonde wood bark.',
    fullDescription: 'White Fig takes you to a shaded sunlit garden in Provence. Dewy green fig leaves and bergamot peel unfold into sweet white fig pulp and green tea, resting gently on blonde cedar wood.',
    notes: {
      top: ['Fig Leaf', 'Bergamot', 'Green Sap'],
      heart: ['Fig', 'Green Tea', 'White Cyclamen'],
      base: ['Blonde Woods', 'Musk', 'Cedarwood']
    },
    character: {
      freshness: 8,
      warmth: 4,
      intensity: 6,
      dayVsNight: 3
    },
    gender: 'Unisex',
    priceFullSize: 94,
    discoverySize: '8 mL',
    rating: 4.8,
    reviewCount: 92,
    image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&q=80&w=1000',
    secondaryImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=1000',
    lifestyleImage: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&q=80&w=1000',
    isNewArrival: true,
    highlights: [
      'Naturally extracted green botanicals',
      'Balanced sweet pulp with dry bark',
      'Modern artistic botanical scent'
    ],
    recommendedFor: ['Spring afternoons', 'Creative work sessions', 'Al fresco dining']
  },
  {
    id: 'citrus-n1',
    slug: 'citrus-n1',
    name: 'CITRUS N°1',
    family: 'Citrus Aromatic',
    profile: 'Bright, modern and energetic',
    shortDescription: 'Sun-kissed Italian citrus blossoms elevated by crushed basil and vetiver.',
    fullDescription: 'Citrus N°1 bursts open with radiant sunlit energy. Cold-pressed Italian lemon peel and juicy mandarin orange shine alongside bitter neroli petals and spicy green basil, anchored by dry vetiver.',
    notes: {
      top: ['Italian Lemon', 'Mandarin', 'Grapefruit Zest'],
      heart: ['Neroli', 'Basil', 'Orange Blossom'],
      base: ['Vetiver', 'Clean Woods', 'White Amber']
    },
    character: {
      freshness: 9,
      warmth: 3,
      intensity: 6,
      dayVsNight: 1
    },
    gender: 'Unisex',
    priceFullSize: 86,
    discoverySize: '8 mL',
    rating: 4.6,
    reviewCount: 79,
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=1000',
    secondaryImage: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&q=80&w=1000',
    lifestyleImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1000',
    highlights: [
      'Cold-pressed Calabrian lemon oil',
      'Crisp herbal undertones',
      'Uplifting scent profile'
    ],
    recommendedFor: ['Morning energizer', 'Warm weather', 'Casual office wear']
  },
  {
    id: 'oud-shadow',
    slug: 'oud-shadow',
    name: 'OUD SHADOW',
    family: 'Woody Oriental',
    profile: 'Powerful but controlled',
    shortDescription: 'Aged agarwood smoked over dark crimson roses and glowing amber resins.',
    fullDescription: 'Oud Shadow represents the peak of fragrance craftsmanship. Rare Cambodian agarwood is balanced with delicate dark rose petals, saffron threads, and warm patchouli leaf for an enigmatic aura.',
    notes: {
      top: ['Saffron', 'Bergamot', 'Nutmeg'],
      heart: ['Oud Accord', 'Rose', 'Guaiacwood'],
      base: ['Patchouli', 'Amber', 'Sandalwood']
    },
    character: {
      freshness: 2,
      warmth: 10,
      intensity: 10,
      dayVsNight: 10
    },
    gender: 'Unisex',
    priceFullSize: 118,
    discoverySize: '8 mL',
    rating: 4.8,
    reviewCount: 164,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=1000',
    secondaryImage: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=1000',
    lifestyleImage: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=1000',
    highlights: [
      'Sustainably sourced naturally aged agarwood',
      'Commanding projection and magnetic longevity',
      'Exquisite dark glass presentation'
    ],
    recommendedFor: ['Black-tie events', 'Winter evenings', 'Connoisseur collections']
  },
  {
    id: 'cashmere-01',
    slug: 'cashmere-01',
    name: 'CASHMERE 01',
    family: 'Musk / Amber',
    profile: 'Smooth, intimate and understated',
    shortDescription: 'A second-skin veil of warm cashmere woods, soft orris and skin musks.',
    fullDescription: 'Cashmere 01 is understated tactile luxury in bottled form. A whisper of pink pepper and bergamot gives way to velvety cashmeran wood and powdery orris root, fusing seamlessly into your skin chemistry.',
    notes: {
      top: ['Bergamot', 'Pink Pepper', 'White Tea'],
      heart: ['Cashmere Wood', 'Orris', 'Cedar Blossom'],
      base: ['Skin Musk', 'Amber', 'Clean Vanilla']
    },
    character: {
      freshness: 5,
      warmth: 7,
      intensity: 4,
      dayVsNight: 5
    },
    gender: 'Unisex',
    priceFullSize: 102,
    discoverySize: '8 mL',
    rating: 4.9,
    reviewCount: 203,
    image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=1000',
    secondaryImage: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=1000',
    lifestyleImage: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=1000',
    isBestSeller: true,
    highlights: [
      'Second-skin chemistry adaptation',
      'Cozy, non-overpowering radiance',
      'Cult favorite for daily understated luxury'
    ],
    recommendedFor: ['Daily effortless luxury', 'Intimate moments', 'Sensitive noses']
  }
];
