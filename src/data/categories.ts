export type CategorySlug =
  | 'flowers'
  | 'bags'
  | 'keychains'
  | 'apparel'
  | 'others';

export interface Category {
  slug: CategorySlug;
  name: string;
  shortLabel: string;
  description: string;
  image: string;
  accentBg: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: 'flowers',
    name: 'Flowers & Bouquets',
    shortLabel: 'Flowers',
    description: 'Everlasting crochet tulips, roses, lilies, and sunflowers wrapped for gifting.',
    image: '/images/products/rose-bouquet-1.jpg',
    accentBg: 'bg-[#FDE8EE]',
  },
  {
    slug: 'bags',
    name: 'Bags & Totes',
    shortLabel: 'Bags',
    description: 'Daisy totes, rainbow carryalls, crossbody slings, and mini pouches.',
    image: '/images/products/daisy-tote-1.jpg',
    accentBg: 'bg-[#E9DDF5]',
  },
  {
    slug: 'keychains',
    name: 'Keychains & Charms',
    shortLabel: 'Keychains',
    description: 'Cute pocket-sized plush keychains, tulips, and bag charms.',
    image: '/images/products/penguin-keychain-1.jpg',
    accentBg: 'bg-[#FFF0E0]',
  },
  {
    slug: 'apparel',
    name: 'Apparel & Wearables',
    shortLabel: 'Apparel',
    description: 'Cozy handmade crochet cardigans, mesh tops, and fingerless gloves.',
    image: '/images/products/watermelon-cardigan-1.jpg',
    accentBg: 'bg-[#F5E6F0]',
  },
  {
    slug: 'others',
    name: 'Plushies & Others',
    shortLabel: 'Others',
    description: 'Custom plushies, flower pots, bookmarks, doilies, and gift sets.',
    image: '/images/products/crochet-bear-real-1.jpg',
    accentBg: 'bg-[#E8F3EE]',
  },
];
