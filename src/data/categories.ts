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
    description: 'Everlasting crochet tulips, roses, and sunflowers wrapped for gifting.',
    image: '/images/products/rose-bouquet-1.svg',
    accentBg: 'bg-[#FDE8EE]',
  },
  {
    slug: 'bags',
    name: 'Bags & Totes',
    shortLabel: 'Bags',
    description: 'Daisy granny-square totes, mini pouches, and everyday carryalls.',
    image: '/images/products/daisy-tote-1.svg',
    accentBg: 'bg-[#E9DDF5]',
  },
  {
    slug: 'keychains',
    name: 'Keychains & Charms',
    shortLabel: 'Keychains',
    description: 'Cute pocket-sized sunflowers, plush charms, and bag accessories.',
    image: '/images/products/sunflower-keychain-1.svg',
    accentBg: 'bg-[#FFF0E0]',
  },
  {
    slug: 'apparel',
    name: 'Apparel & Wearables',
    shortLabel: 'Apparel',
    description: 'Cozy handmade crochet shirts, shrugs, and fingerless gloves.',
    image: '/images/products/crochet-shirt-1.svg',
    accentBg: 'bg-[#F5E6F0]',
  },
  {
    slug: 'others',
    name: 'Plushies & Others',
    shortLabel: 'Others',
    description: 'Custom plushies, coasters, bookmarks, and thoughtful gift pieces.',
    image: '/images/products/bear-plushie-1.svg',
    accentBg: 'bg-[#E8F3EE]',
  },
];
