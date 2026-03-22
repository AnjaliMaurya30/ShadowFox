import type { ProductCategory } from '../types';

export const categoryHighlights: Array<{
  name: ProductCategory;
  tagline: string;
  description: string;
  stat: string;
}> = [
  {
    name: 'Candles',
    tagline: 'Scented rituals',
    description: 'Small-batch candles layered with warm, atmospheric fragrance profiles and gift-ready vessels.',
    stat: 'Weekly studio pours',
  },
  {
    name: 'Jewelry',
    tagline: 'Quiet statement pieces',
    description: 'Light-catching artisan jewelry crafted for everyday elegance and occasion gifting.',
    stat: 'Hand-finished closures',
  },
  {
    name: 'Organic Soaps',
    tagline: 'Elevated body care',
    description: 'Botanical soaps with soft lather, gentle textures, and skincare-minded ingredients.',
    stat: 'Cold-processed in small batches',
  },
  {
    name: 'Crochet',
    tagline: 'Soft tactile keepsakes',
    description: 'Textural crochet pieces that feel modern, giftable, and visually rich on the shelf.',
    stat: 'Custom colorways available',
  },
  {
    name: 'Resin Art',
    tagline: 'Functional art objects',
    description: 'Glossy resin pieces that preserve florals, marbling, and story-driven details.',
    stat: 'One-of-one pours',
  },
];

export const whyChooseUs = [
  {
    title: 'Curated small-batch quality',
    description:
      'Every collection is produced in intentionally limited runs, so the site experience emphasizes discovery without overwhelming the shopper.',
  },
  {
    title: 'Built for personal gifting',
    description:
      'Customization options, warm copy, and a friction-light checkout flow make it easy to shop for yourself or someone else.',
  },
  {
    title: 'Thoughtful artisan storytelling',
    description:
      'Materials, process, and makers are surfaced throughout the browsing experience to create trust and emotional connection.',
  },
];

export const testimonials = [
  {
    name: 'Elena Brooks',
    role: 'Interior stylist',
    quote:
      'The filtering feels effortless and the product pages actually make each piece feel handmade instead of mass-produced.',
  },
  {
    name: 'Maya Singh',
    role: 'Gift shopper',
    quote:
      'I found a personalized resin frame and finished checkout in minutes. It felt premium without being complicated.',
  },
  {
    name: 'Jordan Hale',
    role: 'Returning customer',
    quote:
      'The boutique aesthetic is gorgeous, but the real win is how quickly I can compare, save, and buy products on mobile.',
  },
];

export const artisanProfiles = [
  {
    name: 'Anjali Maurya',
    craft: 'Fragrance & candles',
    description:
      'Anjali blends fragrance like a stylist, balancing warm resins and soft florals so every candle feels atmospheric rather than overpowering.',
  },
  {
    name: 'Meera Khanna',
    craft: 'Crochet & soft goods',
    description:
      'Meera reinterprets traditional stitch work with modern color stories, oversized textures, and giftable finishing details.',
  },
  {
    name: 'Nandita Rao',
    craft: 'Resin keepsakes',
    description:
      'Nandita specializes in resin compositions that preserve memory pieces, pressed blooms, and light-catching pigments.',
  },
];

export const brandValues = [
  {
    title: 'Sustainability',
    description: 'Reusable vessels, low-waste packing choices, and slow production rhythms that respect materials.',
  },
  {
    title: 'Uniqueness',
    description: 'Natural variation is treated as a feature, making each piece feel singular rather than uniform.',
  },
  {
    title: 'Craftsmanship',
    description: 'Clean finishing, better materials, and patient process choices shape every collection in the store.',
  },
];

export const faqItems = [
  {
    question: 'How quickly do handmade orders ship?',
    answer:
      'In-stock items typically ship within 2 to 4 business days. Made-to-order or personalized products usually take 5 to 9 business days before dispatch.',
  },
  {
    question: 'Can I request custom colors or personalization?',
    answer:
      'Yes. Products marked customizable include a field on the product page so shoppers can leave notes for names, colors, scent preferences, or gifting details.',
  },
  {
    question: 'Do you offer gift packaging?',
    answer:
      'Most collections arrive in boutique-style packaging by default. Selected products can include handwritten notes or upgraded wrapping during checkout.',
  },
  {
    question: 'What happens if a live Supabase catalog is unavailable?',
    answer:
      'The storefront gracefully falls back to a local curated catalog so browsing, filtering, wishlist, cart, and checkout all continue to work.',
  },
];
