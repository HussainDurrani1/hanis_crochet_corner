import type { CategorySlug } from './categories.ts';

export type AvailabilityStatus = 'available' | 'made_to_order' | 'unavailable';

export interface ProductVariantOption {
  name: string;
  colorHex?: string;
}

export interface ProductVariantGroup {
  label: string;
  options: ProductVariantOption[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  shortDescription: string;
  description: string;
  images: string[];
  prepTime: string;
  availability: AvailabilityStatus;
  isFeatured?: boolean;
  isMostSold?: boolean;
  variants?: ProductVariantGroup;
  details: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'prod-rose-bouquet',
    slug: 'crochet-rose-bouquet',
    name: 'Crochet Rose Bouquet',
    category: 'flowers',
    price: 2500,
    shortDescription: 'Timeless 5-stem crochet rose bouquet wrapped with satin ribbon.',
    description:
      'A handcrafted bouquet of soft crochet roses that never wilt. Perfect for birthdays, anniversaries, or graduation gifts.',
    images: [
      '/images/products/rose-bouquet-1.svg',
      '/images/products/rose-bouquet-2.svg',
      '/images/products/rose-bouquet-3.svg',
    ],
    prepTime: 'Min. 4–5 days',
    availability: 'made_to_order',
    isFeatured: true,
    isMostSold: true,
    variants: {
      label: 'Color Palette',
      options: [
        { name: 'Dusty Pink & Cream', colorHex: '#E989A8' },
        { name: 'Rose Red', colorHex: '#C94F75' },
        { name: 'Soft Lavender', colorHex: '#C7AEE8' },
      ],
    },
    details: [
      'Includes 5 hand-crocheted roses & eucalyptus leaves',
      'Wrapped in aesthetic Korean-style paper with satin bow',
      'Custom flower count & wrapping colors available via DM',
    ],
  },
  {
    id: 'prod-tulip-bouquet',
    slug: 'pastel-tulip-bouquet',
    name: 'Pastel Tulip Bouquet',
    category: 'flowers',
    price: 2200,
    shortDescription: 'Sweet pastel tulips crafted with soft milk-cotton yarn.',
    description:
      'Delicate crochet tulips in dreamy pastel shades. Lightweight, durable, and gift-ready for someone special.',
    images: [
      '/images/products/tulip-bouquet-1.svg',
      '/images/products/tulip-bouquet-2.svg',
    ],
    prepTime: 'Min. 3–4 days',
    availability: 'made_to_order',
    isFeatured: true,
    isMostSold: true,
    variants: {
      label: 'Tulip Mix',
      options: [
        { name: 'Pink & Cream', colorHex: '#F2A9C0' },
        { name: 'Lavender & White', colorHex: '#D8C2F0' },
        { name: 'All Peach', colorHex: '#F6B89E' },
      ],
    },
    details: [
      '6 hand-stitched tulip stems with wired leaves',
      'Bendable stems for easy vase or bouquet styling',
      'Gift tag included on request via WhatsApp',
    ],
  },
  {
    id: 'prod-sunflower-bouquet',
    slug: 'sunshine-sunflower-bouquet',
    name: 'Sunflower Single / Trio',
    category: 'flowers',
    price: 1600,
    shortDescription: 'Bright golden crochet sunflowers to light up any desk or gift box.',
    description:
      'Cheerful hand-crocheted sunflowers with rich chocolate centers and bright petals. Available as a single stem or trio.',
    images: [
      '/images/products/sunflower-bouquet-1.svg',
      '/images/products/sunflower-bouquet-2.svg',
    ],
    prepTime: 'Min. 2–3 days',
    availability: 'available',
    isMostSold: true,
    variants: {
      label: 'Bouquet Size',
      options: [
        { name: 'Single Stem Wrap' },
        { name: 'Trio Bouquet' },
      ],
    },
    details: [
      'Made with soft anti-pilling cotton-blend yarn',
      'Great for farewells, pop-up gifts, and study desks',
    ],
  },
  {
    id: 'prod-daisy-tote',
    slug: 'daisy-crochet-tote-bag',
    name: 'Daisy Crochet Tote Bag',
    category: 'bags',
    price: 2800,
    shortDescription: 'Chunky cream tote featuring an oversized 3D crochet daisy.',
    description:
      'Our viral university-favorite tote bag! Spacious enough for notebooks, a pouch, and daily essentials with sturdy braided handles.',
    images: [
      '/images/products/daisy-tote-1.svg',
      '/images/products/daisy-tote-2.svg',
      '/images/products/daisy-tote-3.svg',
    ],
    prepTime: 'Min. 6–8 days',
    availability: 'made_to_order',
    isFeatured: true,
    isMostSold: true,
    variants: {
      label: 'Base Color',
      options: [
        { name: 'Warm Cream', colorHex: '#F4E5D2' },
        { name: 'Midnight Black', colorHex: '#2E252B' },
        { name: 'Soft Sage', colorHex: '#B6CEBA' },
      ],
    },
    details: [
      'Sturdy tight-knit stitch to hold everyday weight',
      'Optional inner fabric lining (discuss on WhatsApp)',
      'Custom strap drop length available',
    ],
  },
  {
    id: 'prod-mini-pouch',
    slug: 'tulip-drawstring-pouch',
    name: 'Tulip Drawstring Pouch',
    category: 'bags',
    price: 1100,
    shortDescription: 'Pocket-sized crochet pouch for AirPods, lip balm, and coins.',
    description:
      'Cute drawstring mini bag adorned with mini crochet tulip buds. Keeps your small essentials safe inside bigger totes.',
    images: [
      '/images/products/tulip-pouch-1.svg',
      '/images/products/tulip-pouch-2.svg',
    ],
    prepTime: 'Min. 2–3 days',
    availability: 'available',
    variants: {
      label: 'Color',
      options: [
        { name: 'Cream & Pink', colorHex: '#E989A8' },
        { name: 'Cream & Lavender', colorHex: '#C7AEE8' },
      ],
    },
    details: [
      'Fits AirPods, lip gloss, keys, and cards',
      'Smooth drawstring closure',
    ],
  },
  {
    id: 'prod-sunflower-keychain',
    slug: 'sunflower-keychain',
    name: 'Sunflower Keychain',
    category: 'keychains',
    price: 450,
    shortDescription: 'Mini crochet sunflower charm with sturdy gold clasp.',
    description:
      'A pocket-sized burst of sunshine for your keys, backpack, or tote bag. One of our top stall bestsellers!',
    images: [
      '/images/products/sunflower-keychain-1.svg',
      '/images/products/sunflower-keychain-2.svg',
    ],
    prepTime: 'Ready to ship',
    availability: 'available',
    isFeatured: true,
    isMostSold: true,
    details: [
      'Approx. 7 cm diameter flower',
      'Includes rust-resistant keyring clasp',
      'Bulk order discounts available for events/favors',
    ],
  },
  {
    id: 'prod-flower-duo-keychain',
    slug: 'twin-daisy-keychain',
    name: 'Twin Daisy Bag Charm',
    category: 'keychains',
    price: 550,
    shortDescription: 'Double puffy crochet flowers on a cute pastel clasp.',
    description:
      'Two puffy 6-petal flowers dangling together—adds instant aesthetic charm to keys, AirPod cases, or handbags.',
    images: [
      '/images/products/twin-daisy-1.svg',
      '/images/products/twin-daisy-2.svg',
    ],
    prepTime: 'Min. 1–2 days',
    availability: 'available',
    isMostSold: true,
    variants: {
      label: 'Flower Pair',
      options: [
        { name: 'Pink & Peach', colorHex: '#E989A8' },
        { name: 'Lavender & Cream', colorHex: '#D8C2F0' },
      ],
    },
    details: [
      'Lightweight, soft, and washable',
      'Custom color combinations via WhatsApp',
    ],
  },
  {
    id: 'prod-crochet-shirt',
    slug: 'open-knit-crochet-shirt',
    name: 'Open-Knit Crochet Cardigan',
    category: 'apparel',
    price: 4200,
    shortDescription: 'Breezy handmade button-up crochet shirt for layering.',
    description:
      'Crafted stitch by stitch with breathable cotton yarn. Effortlessly aesthetic over basic tees or tank tops.',
    images: [
      '/images/products/crochet-shirt-1.svg',
      '/images/products/crochet-shirt-2.svg',
    ],
    prepTime: 'Min. 10–14 days',
    availability: 'made_to_order',
    isFeatured: true,
    variants: {
      label: 'Size',
      options: [{ name: 'Small' }, { name: 'Medium' }, { name: 'Large' }],
    },
    details: [
      'Custom measurements & sleeve lengths discussed on DM',
      '100% breathable soft cotton yarn',
      'Hand-wash cold & lay flat to dry',
    ],
  },
  {
    id: 'prod-fingerless-gloves',
    slug: 'cozy-mesh-arm-warmers',
    name: 'Cozy Mesh Arm Warmers',
    category: 'apparel',
    price: 1300,
    shortDescription: 'Trendy crochet fingerless gloves with delicate cuff detail.',
    description:
      'Inspired by our viral Spider-Man & floral reel aesthetics—lightweight crochet arm warmers perfect for layering.',
    images: [
      '/images/products/arm-warmers-1.svg',
      '/images/products/arm-warmers-2.svg',
    ],
    prepTime: 'Min. 3–4 days',
    availability: 'made_to_order',
    variants: {
      label: 'Color',
      options: [
        { name: 'Charcoal Black', colorHex: '#2E252B' },
        { name: 'Cream', colorHex: '#F4E5D2' },
        { name: 'Dusty Pink', colorHex: '#E989A8' },
      ],
    },
    details: [
      'Stretchable ribbed wrist fit',
      'Great for casual streetwear & cozy outfits',
    ],
  },
  {
    id: 'prod-bear-plushie',
    slug: 'crochet-bear-plushie',
    name: 'Crochet Bear Plushie',
    category: 'others',
    price: 1900,
    shortDescription: 'Huggable mini teddy bear with a soft pink ribbon bow.',
    description:
      'Ultra-soft plush yarn teddy bear handmade with child-safe details and a sweet satin ribbon.',
    images: [
      '/images/products/bear-plushie-1.svg',
      '/images/products/bear-plushie-2.svg',
    ],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    isFeatured: true,
    isMostSold: true,
    variants: {
      label: 'Ribbon Color',
      options: [
        { name: 'Blush Pink', colorHex: '#E989A8' },
        { name: 'Soft Blue', colorHex: '#A7C7E7' },
      ],
    },
    details: [
      'Approx. 18 cm tall',
      'Stuffed with fluffy hypoallergenic fiberfill',
    ],
  },
  {
    id: 'prod-flower-coaster',
    slug: 'floral-cup-coaster-set',
    name: 'Floral Coaster & Cup Holder',
    category: 'others',
    price: 950,
    shortDescription: 'Aesthetic crochet floral coaster that doubles as a mini bouquet.',
    description:
      'Our fan-favorite iced-coffee desk companion! Folds up into a tiny flower pot when not holding your mug.',
    images: [
      '/images/products/floral-coaster-1.svg',
      '/images/products/floral-coaster-2.svg',
    ],
    prepTime: 'Min. 2–3 days',
    availability: 'available',
    details: [
      'Heat-resistant cotton yarn',
      'Customizable flower rim colors',
    ],
  },
  {
    id: 'prod-custom-bouquet-box',
    slug: 'custom-gift-hamper',
    name: 'Custom Crochet Gift Set',
    category: 'others',
    price: 3500,
    shortDescription: 'Curated gift box with flowers, keychain & personalized card.',
    description:
      'Want to mix and match a bouquet, keychain, and plushie? Start with this estimate and customize everything on WhatsApp.',
    images: [
      '/images/products/gift-set-1.svg',
      '/images/products/gift-set-2.svg',
    ],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    details: [
      'Includes aesthetic gift box & shredded paper filler',
      'Final items & total agreed with Hani on WhatsApp',
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatPrice(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}
