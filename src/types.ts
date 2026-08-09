export type FragranceFamily =
  | 'Woody Amber'
  | 'Woody Fresh'
  | 'Warm & Spicy'
  | 'Floral Woody'
  | 'Fresh / Aquatic'
  | 'Amber Spicy'
  | 'Green / Woody'
  | 'Citrus Aromatic'
  | 'Woody Oriental'
  | 'Musk / Amber';

export interface FragranceNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface ScentCharacter {
  freshness: number; // 1 - 10
  warmth: number;    // 1 - 10
  intensity: number; // 1 - 10
  dayVsNight: number; // 1 (Day) to 10 (Night)
}

export interface Fragrance {
  id: string;
  slug: string;
  name: string;
  family: FragranceFamily;
  profile: string;
  shortDescription: string;
  fullDescription: string;
  notes: FragranceNotes;
  character: ScentCharacter;
  gender: 'Unisex' | 'Men' | 'Women';
  priceFullSize: number; // e.g. 98 for 50mL
  discoverySize: string; // e.g. "8 mL"
  rating: number;
  reviewCount: number;
  image: string;
  secondaryImage: string;
  lifestyleImage: string;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  highlights: string[];
  recommendedFor: string[];
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  scentsPerMonth: number;
  pricePerMonth: number;
  perScentPrice: number;
  savings: string;
  features: string[];
  isPopular?: boolean;
}

export interface CartItem {
  id: string;
  fragranceId: string;
  purchaseType: 'one-time' | 'subscription';
  size: string; // "50 mL" or "8 mL Subscription"
  price: number;
  quantity: number;
  planId?: string;
}

export interface WishlistItem {
  fragranceId: string;
  addedAt: string;
}

export interface Review {
  id: string;
  fragranceId?: string;
  authorName: string;
  verifiedBuyer: boolean;
  rating: number;
  title: string;
  comment: string;
  date: string;
  location?: string;
}

export interface GiftSubscription {
  months: number;
  price: number;
  recipientName: string;
  recipientEmail: string;
  deliveryDate: string;
  personalMessage: string;
  senderName: string;
  senderEmail: string;
}

export interface SubscriptionQueueItem {
  month: string; // e.g. "September 2026"
  fragranceId: string;
  status: 'Upcoming' | 'Processing' | 'Delivered' | 'Skipped';
  estimatedShipDate: string;
}

export type PageView =
  | 'home'
  | 'shop'
  | 'collections'
  | 'pdp'
  | 'subscription'
  | 'scent-finder'
  | 'gifts'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'account'
  | 'subscription-dashboard'
  | 'reviews'
  | 'about'
  | 'faq'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'shipping-policy'
  | 'refund-policy'
  | 'sub-terms';
