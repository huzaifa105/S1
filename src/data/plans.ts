import { SubscriptionPlan } from '../types';

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'sig-one',
    name: 'SIGNATURE ONE',
    scentsPerMonth: 1,
    pricePerMonth: 19,
    perScentPrice: 19,
    savings: 'Standard Discovery',
    features: [
      '1 × 8 mL travel atomizing spray (~120 sprays)',
      'Free sleek metallic chrome protective case',
      'Choose any fragrance from our full catalog',
      'Free shipping on all monthly deliveries',
      'Flexible queue: swap, skip, pause or cancel anytime'
    ]
  },
  {
    id: 'sig-two',
    name: 'SIGNATURE TWO',
    scentsPerMonth: 2,
    pricePerMonth: 34,
    perScentPrice: 17,
    savings: 'Save $4 / month',
    isPopular: true,
    features: [
      '2 × 8 mL travel atomizing sprays (~240 sprays)',
      '2 × sleek metallic chrome cases included',
      'Curate day & evening fragrance pairings',
      '15% discount on full 50 mL bottle upgrades',
      'Free shipping + priority queue dispatch'
    ]
  },
  {
    id: 'sig-three',
    name: 'SIGNATURE THREE',
    scentsPerMonth: 3,
    pricePerMonth: 47,
    perScentPrice: 15.66,
    savings: 'Save $10 / month',
    features: [
      '3 × 8 mL travel atomizing sprays (~360 sprays)',
      '3 × luxury brushed silver cases',
      'Complete seasonal fragrance wardrobe',
      '20% discount on full 50 mL bottle upgrades',
      'VIP concierge scent consultation access'
    ]
  }
];
