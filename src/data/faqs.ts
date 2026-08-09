export interface FAQItem {
  question: string;
  answer: string;
  category: 'Membership' | 'Fragrances' | 'Shipping & Billing' | 'Gifting' | 'Returns & Support';
}

export const FAQS: FAQItem[] = [
  {
    category: 'Membership',
    question: 'How does the Signature One subscription work?',
    answer: 'Each month, you receive your choice of 8 mL travel atomizing spray (~120 sprays) housed in a sleek metallic chrome case. You manage your monthly queue from your account dashboard, choosing what to experience next. Shipping is always free.'
  },
  {
    category: 'Membership',
    question: 'Can I change, skip, pause, or cancel my subscription?',
    answer: 'Yes, completely. You have total freedom. You can swap your upcoming fragrance selection anytime before your monthly billing date, skip a month with one click, pause your account, or cancel with zero hassle or hidden fees.'
  },
  {
    category: 'Fragrances',
    question: 'How much fragrance is in the 8 mL discovery size?',
    answer: 'Each 8 mL bottle provides approximately 120 spray applications — enough for daily generous wear for a full month (4 sprays per day). It comes with a reusable luxury chrome protective casing.'
  },
  {
    category: 'Fragrances',
    question: 'Can I purchase full-size 50 mL bottles without a subscription?',
    answer: 'Yes! All 10 Signature One fragrances are available for individual one-time 50 mL bottle purchase ($86–$118). Subscription members enjoy 15–20% discounts on full-bottle upgrades.'
  },
  {
    category: 'Shipping & Billing',
    question: 'When will my monthly order ship and how much is shipping?',
    answer: 'Standard shipping is always free for subscription deliveries and one-time orders over $50 within the United States. Subscription shipments dispatch within 2 business days of your monthly billing date.'
  },
  {
    category: 'Shipping & Billing',
    question: 'Where is Signature One based?',
    answer: 'Signature One is proudly curated and fulfilled out of Longview, Texas 75603. Our customer concierge team can be reached at support@signatureone.com or +1 (707) 727-9826.'
  },
  {
    category: 'Gifting',
    question: 'How do gift subscriptions work?',
    answer: 'When you purchase a 3, 6, or 12-month gift subscription, we send a luxury gift email or physical voucher with a personal message to the recipient on the date you select. The recipient then chooses their own fragrances each month.'
  },
  {
    category: 'Returns & Support',
    question: 'What is your return policy?',
    answer: 'Unopened full-size 50 mL bottles in original silver embossed packaging may be returned within 30 days of delivery for a full refund or exchange. Due to hygiene guidelines, opened 8 mL travel sprays are non-returnable, but our Scent Satisfaction Guarantee allows a one-time queue exchange.'
  }
];
