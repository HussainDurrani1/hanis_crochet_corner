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
    price: 500,
    shortDescription: 'Timeless hand-crocheted rose bouquet wrapped with satin ribbon.',
    description:
      'A handcrafted bouquet of soft crochet roses that never wilt. Available as a single stem wrap or full multi-rose bouquet for birthdays, anniversaries, or graduation gifts.',
    images: [
      '/images/products/rose-bouquet-1.jpg',
      '/images/products/rose-bouquet-2.jpg',
    ],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    isFeatured: true,
    isMostSold: true,
    variants: {
      label: 'Color Palette',
      options: [
        { name: 'Classic Rose Red', colorHex: '#C94F75' },
        { name: 'Dusty Pink & Cream', colorHex: '#E989A8' },
        { name: 'Soft Lavender', colorHex: '#C7AEE8' },
      ],
    },
    details: [
      'Single stem starts at Rs. 500; multi-stem bouquets quoted on WhatsApp',
      'Wrapped in aesthetic Kraft or Korean-style paper with satin bow',
      'Custom flower count & wrapping colors available via DM',
    ],
  },
  {
    id: 'prod-tulip-bouquet',
    slug: 'pastel-tulip-bouquet',
    name: 'Pastel Tulip Bouquet',
    category: 'flowers',
    price: 1500,
    shortDescription: 'Sweet pastel tulips crafted with soft milk-cotton yarn.',
    description:
      'Delicate crochet tulips in dreamy pastel shades. Lightweight, durable, and gift-ready for someone special.',
    images: [
      '/images/products/tulip-bouquet-1.jpg',
      '/images/products/tulip-bouquet-2.jpg',
      '/images/products/tulip-bouquet-3.jpg',
      '/images/products/tulip-bouquet-4.jpg',
    ],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    isFeatured: true,
    isMostSold: true,
    variants: {
      label: 'Tulip Mix',
      options: [
        { name: 'Lavender & Pink', colorHex: '#D8C2F0' },
        { name: 'Pink & Cream', colorHex: '#F2A9C0' },
        { name: 'All Peach', colorHex: '#F6B89E' },
      ],
    },
    details: [
      'Hand-stitched tulip stems with wired leaves',
      'Bendable stems for easy vase or bouquet styling',
      'Gift tag included on request via WhatsApp',
    ],
  },
  {
    id: 'prod-sunflower-bouquet',
    slug: 'sunshine-sunflower-bouquet',
    name: 'Sunshine Sunflower Bouquet',
    category: 'flowers',
    price: 3000,
    shortDescription: 'Bright golden crochet sunflowers to light up any desk or gift box.',
    description:
      'Cheerful hand-crocheted sunflowers with rich chocolate centers and bright petals. Available as a single stem or full wrapped bouquet.',
    images: [
      '/images/products/sunflower-bouquet-1.jpg',
      '/images/products/sunflower-bouquet-2.jpg',
      '/images/products/sunflower-bouquet-3.jpg',
      '/images/products/sunflower-bouquet-4.jpg',
    ],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    isMostSold: true,
    variants: {
      label: 'Bouquet Size',
      options: [
        { name: 'Single Stem (Rs. 700)' },
        { name: 'Trio / Full Bouquet' },
      ],
    },
    details: [
      'Made with soft anti-pilling cotton-blend yarn',
      'Great for farewells, pop-up gifts, and study desks',
    ],
  },
  {
    id: 'prod-spiderman-bouquet',
    slug: 'spiderman-crochet-bouquet',
    name: 'Spider-Man Crochet Bouquet',
    category: 'flowers',
    price: 2600,
    shortDescription: 'Viral crochet Spider-Man plushie wrapped with blue & red tulips.',
    description:
      'Our fan-favorite Spider-Man plushie tucked inside a bouquet of hand-crocheted red and royal-blue tulips. The ultimate geeky gift!',
    images: [
      '/images/products/spiderman-bouquet-1-pro.jpg',
      '/images/products/spiderman-bouquet-2.jpg',
      '/images/products/spiderman-bouquet-3.jpg',
      '/images/products/spiderman-bouquet-4.jpg',
      '/images/products/spiderman-bouquet-5.jpg',
    ],
    prepTime: 'Min. 7-9  days',
    availability: 'made_to_order',
    isFeatured: true,
    isMostSold: true,
    details: [
      'Includes handmade crochet Spider-Man amigurumi & 3-4 tulips',
      'Custom wrapping paper & ribbon color options',
    ],
  },
  {
    id: 'prod-lavender-bouquet',
    slug: 'lavender-crochet-bouquet',
    name: 'Lavender Crochet Bouquet',
    category: 'flowers',
    price: 1500,
    shortDescription: 'Calming purple & lilac crochet lavender stems in white wrap.',
    description:
      'Textured crochet lavender stalks tied with a satin purple ribbon. Everlasting floral decor for desks, nightstands, and gifting.',
    images: [
      '/images/products/lavender-bouquet-1.jpg',
      '/images/products/lavender-bouquet-2.jpg',
      '/images/products/lavender-bouquet-3.jpg',
    ],
    prepTime: 'Min. 3–4 days',
    availability: 'made_to_order',
    details: [
      'Includes 5–6 multi-tone purple lavender stems',
      'Wrapped with satin ribbon bow',
    ],
  },
  {
    id: 'prod-lilies-bouquet',
    slug: 'crochet-lilies',
    name: 'Crochet Lilies',
    category: 'flowers',
    price: 800,
    shortDescription: 'Sculpted crochet lilies in crisp white, midnight blue, or pastel wrap.',
    description:
      'Delicate six-petal crochet lilies with stitched stamen detail. Looks stunning as a minimalist duo or wrapped single statement bloom.',
    images: [
      '/images/products/lilies-1-pro.jpg',
      '/images/products/white-lily-bouquet-1.jpg',
    ],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    variants: {
      label: 'Lily Color',
      options: [
        { name: 'White & Midnight Blue', colorHex: '#1D2951' },
        { name: 'Pure White', colorHex: '#F9F6F0' },
        { name: 'Blush Pink', colorHex: '#E989A8' },
      ],
    },
    details: [
      'Wired petals hold their natural bloom shape',
      'Custom color pairings available via WhatsApp',
    ],
  },
  {
    id: 'prod-sunflower-lily-bouquet',
    slug: 'sunflower-lily-bouquet',
    name: 'Sunflower & Lily Bouquet',
    category: 'flowers',
    price: 3000,
    shortDescription: 'Lush mixed bouquet of golden sunflowers and blush pink lilies.',
    description:
      'A full, cheerful arrangement combining bright crochet sunflowers with soft pink lilies and leafy stems in pastel paper.',
    images: ['/images/products/sunflower-lily-bouquet-1.jpg'],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    details: [
      'Handcrafted mix of sunflowers, lilies, and leaves',
      'Includes pastel gift wrapping & satin ribbon',
    ],
  },
  {
    id: 'prod-daisy-tote',
    slug: 'crochet-ruffle-bag',
    name: 'Crochet Ruffle Bag',
    category: 'bags',
    price: 2800,
    shortDescription: 'Chunky crochet tote featuring an oversized 3D daisy motif.',
    description:
      'Our viral university-favorite bag! Spacious enough for notebooks, a pouch, and daily essentials with sturdy braided handles and scalloped trim.',
    images: [
      '/images/products/daisy-tote-1.jpg',
      '/images/products/daisy-bag-1.jpg',
      '/images/products/daisy-bag-2.jpg',
      '/images/products/daisy-tote-2.jpg',
      '/images/products/daisy-tote-3.jpg',
    ],
    prepTime: 'Min. 6–8 days',
    availability: 'made_to_order',
    isFeatured: true,
    isMostSold: true,
    variants: {
      label: 'Base Color',
      options: [
        { name: 'Crimson Red & Cream', colorHex: '#9E1B32' },
        { name: 'Warm Cream', colorHex: '#F4E5D2' },
        { name: 'Midnight Black', colorHex: '#2E252B' },
      ],
    },
    details: [
      'Sturdy tight-knit stitch to hold everyday weight',
      'Optional inner fabric lining (discuss on WhatsApp)',
      'Custom strap drop length available',
    ],
  },
  {
    id: 'prod-rainbow-tote',
    slug: 'rainbow-crochet-dount-bag',
    name: 'Rainbow Dount Bag',
    category: 'bags',
    price: 2200,
    shortDescription: 'Textured multi-color yarn mini tote with sturdy integrated handle.',
    description:
      'Vibrant, cozy rainbow-variegated crochet mini tote that stands upright on its own. Perfect for brunch outings, wallets, and phones.',
    images: [
      '/images/products/rainbow-tote-1.jpg',
      '/images/products/pastel-mini-tote-1.jpg',
    ],
    prepTime: 'Min.5–7days',
    availability: 'made_to_order',
    details: [
      'Thick structured stitch holds shape cleanly',
      'Available in rainbow earth tones or pastel mix',
    ],
  },
  {
    id: 'prod-star-crossbody',
    slug: 'star-granny-massenger-bag',
    name: 'Star Patch Messenger Bag',
    category: 'bags',
    price: 2400,
    shortDescription: 'Rust-orange & black crochet crossbody featuring bold star squares.',
    description:
      'Statement handmade crossbody bag crafted with two crochet star squares, contrast black flap trim, and a comfortable long strap.',
    images: [
      '/images/products/star-crossbody-1.jpg',
      '/images/products/star-crossbody-2.jpg',
      '/images/products/star-crossbody-3.jpg',
    ],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    details: [
      'Spacious enough for phone, power bank, and small wallet',
      'Custom color combos available on WhatsApp',
    ],
  },
  {
    id: 'prod-geometric-sling',
    slug: 'crossbodyy-crochet-bag',
    name: 'Crochet Crossbody Bag',
    category: 'bags',
    price: 2300,
    shortDescription: 'Crescent-shaped black & cream geometric spiral sling bag.',
    description:
      'Sleek modern crescent sling bag with bold black-and-cream concentric square patterning. Lightweight and easy to style daily.',
    images: [
      '/images/products/geometric-sling-1.jpg',
      '/images/products/geometric-sling-2.jpg',
      '/images/products/geometric-sling-3.jpg',
      '/images/products/geometric-sling-4.jpg',
    ],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    details: [
      'Zippered or button closure options via DM',
      'Adjustable crossbody strap length',
    ],
  },
  {
    id: 'prod-mini-pouch',
    slug: 'crochet-pouch',
    name: 'Crochet Pouch',
    category: 'bags',
    price:800,
    shortDescription: 'Handmade crochet pouch for lipsticks, AirPods, coins, or daily minis.',
    description:
      'Soft, textured crochet pouches designed to keep your lip glosses, AirPods, keys, and coins organized inside bigger totes.',
    images: [
      '/images/products/makeup-pouch-1.jpg',
      '/images/products/makeup-pouch-2.jpg',
      '/images/products/pouch-1.jpg',
      '/images/products/makeup-pouch-3.jpg',
    ],
    prepTime: 'Min.5–7 days',
    availability: 'available',
    variants: {
      label: 'Style',
      options: [
        { name: 'Mustard & Cream Cosmetic Pouch', colorHex: '#D8A338' },
        { name: 'Royal Purple Mini Pouch', colorHex: '#5B3A82' },
      ],
    },
    details: [
      'Fits lipsticks, AirPods, keys, and cards',
      'Washable cotton-blend yarn',
    ],
  },
  {
    id: 'prod-green-cherry-tote',
    slug: 'sage-mesh-tote',
    name: 'Mesh Tote',
    category: 'bags',
    price: 1200,
    shortDescription: 'Breezy emerald-green crochet mesh tote with mini cherry charm.',
    description:
      'Lightweight everyday market and campus mesh tote finished with an adorable handmade crochet cherry bag charm.',
    images: ['/images/products/green-cherry-tote-1.jpg'],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    details: [
      'Includes matching crochet cherry charm',
      'Stretchy open-mesh pattern expands to hold books or groceries',
    ],
  },
  {
    id: 'prod-pink-checkered-tote',
    slug: 'pink-checkered-crochet-tote',
    name: 'Pastel Checkered Crochet Tote',
    category: 'bags',
    price: 2400,
    shortDescription: 'Soft lilac-pink & white checkerboard crochet shoulder tote.',
    description:
      'Trendy pastel checkerboard tote crocheted with tight squares for a structured yet cozy look.',
    images: ['/images/products/pink-checkered-tote-1.jpg'],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    details: [
      'Soft pastel checkerboard pattern',
      'Custom 2-color combinations available via WhatsApp',
    ],
  },
  {
    id: 'prod-penguin-keychain',
    slug: 'penguin-crochet-keychain',
    name: 'Penguin Crochet Keychain',
    category: 'keychains',
    price: 650,
    shortDescription: 'Chubby crochet penguin charm wearing a cozy earflap hat.',
    description:
      'A pocket-sized crochet penguin plush keychain with stitched eyes, tiny wings, and a sturdy silver split keyring. One of our top stall bestsellers!',
    images: [
      '/images/products/penguin-keychain-1.jpg',
      '/images/products/penguin-keychain-2.jpg',
    ],
    prepTime: 'Min. 2–3 days',
    availability: 'made_to_order',
    isFeatured: true,
    isMostSold: true,
    details: [
      'Includes rust-resistant silver keyring',
      'Bulk order discounts available for events/favors',
    ],
  },
  {
    id: 'prod-flower-duo-keychain',
    slug: 'miffy-keychains',
    name: 'Miffy Keychains',
    category: 'keychains',
    price: 600,
    shortDescription: 'Adorable pastel pink & lavender crochet bunny keychains.',
    description:
      'Floppy-eared mini crochet bunnies with stitched faces—get one or a matching twin pair for best friends, couples, keys, or handbags.',
    images: [
      '/images/products/twin-daisy-1.jpg',
      '/images/products/twin-bunny-keychain-1.jpg',
      '/images/products/twin-bunny-keychain-2.jpg',
      '/images/products/bunny-keychains-lamp-1.jpg',
    ],
    prepTime: 'Min. 1–2 days',
    availability: 'made_to_order',
    isMostSold: true,
    variants: {
      label: 'Color Pair',
      options: [
        { name: 'Lavender & Baby Pink', colorHex: '#E989A8' },
        { name: 'Hot Pink & Cream', colorHex: '#D86399' },
      ],
    },
    details: [
      'Lightweight, soft, and washable',
      'Custom pastel color pairs via WhatsApp',
    ],
  },
  {
    id: 'prod-batman-keychain',
    slug: 'batman-crochet-keychain',
    name: 'Batman Crochet Keychain',
    category: 'keychains',
    price: 700,
    shortDescription: 'Mini crochet Batman plushie charm with cape, belt, and bat emblem.',
    description:
      'Handcrafted mini Batman amigurumi keychain complete with pointed cowl ears, yellow utility belt, and cape.',
    images: ['/images/products/batman-keychain-1.jpg'],
    prepTime: 'Min. 2–3 days',
    availability: 'made_to_order',
    details: [
      'Approx. 10 cm tall with metal keyring',
      'Great gift for DC fans and backpacks',
    ],
  },
  {
    id: 'prod-cat-keychain',
    slug: 'cat-crochet-keychain',
    name: 'Sleepy Cat Crochet Keychain',
    category: 'keychains',
    price: 550,
    shortDescription: 'Soft sky-blue mini crochet kitty charm with sleepy stitched face.',
    description:
      'Chubby pastel blue crochet cat keychain that clips effortlessly onto keys, AirPod cases, or tote straps.',
    images: [
      '/images/products/cat-keychain-1.jpg',
      '/images/products/cat-keychain-2.jpg',
    ],
    prepTime: 'Min. 1–2 days',
    availability: 'made_to_order',
    details: [
      'Soft cotton-blend yarn with silver keyring',
      'Custom cat colors available via DM',
    ],
  },
  {
    id: 'prod-teddy-keychain',
    slug: 'ballerina-teddy-keychain',
    name: 'Ballerina Teddy Keychain',
    category: 'keychains',
    price: 600,
    shortDescription: 'Sweet brown crochet teddy bear wearing a ruffled pink tutu.',
    description:
      'Miniature chocolate-brown crochet teddy bear dressed in a bright pink ruffled skirt, ready to dangle from your bag or keys.',
    images: [
      '/images/products/teddy-keychain-1.jpg',
      '/images/products/teddy-keychain-2.jpg',
    ],
    prepTime: 'Min. 2–3 days',
    availability: 'made_to_order',
    details: [
      'Includes silver keyring clasp',
      'Custom tutu colors available on request',
    ],
  },
  {
    id: 'prod-spiderman-charm',
    slug: 'spiderman-bag-charm',
    name: 'Spider-Man Bag Charm',
    category: 'keychains',
    price: 700,
    shortDescription: 'Hanging crochet Spider-Man charm with white loop for bags & mirrors.',
    description:
      'Cute mini crochet Spider-Man that hangs upside-down or upright from car mirrors, backpacks, and tote handles.',
    images: [
      '/images/products/spiderman-charm-1.jpg',
      '/images/products/spiderman-charm-2.jpg',
    ],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    details: [
      'Soft crochet loop attaches easily without scratching',
      'Pairs great with the Spider-Man Bouquet',
    ],
  },
  {
    id: 'prod-tulip-bag-charm',
    slug: 'lily-of-the-valley-bag-charm',
    name: 'Lily of the Valley Bag Charm',
    category: 'keychains',
    price: 350,
    shortDescription: 'Dangling pink crochet tulip buds with green leaves for handbags.',
    description:
      'Our bestseller bag accessory! Two soft pink crochet tulips with fresh green leaves that tie neatly onto any handbag strap.',
    images: ['/images/products/tulip-bag-charm-1.jpg'],
    prepTime: 'Min. 2–3 days',
    availability: 'made_to_order',
    isMostSold: true,
    details: [
      'Priced at Rs. 350 for a pair of tulips with leaves',
      'Custom tulip colors available via WhatsApp',
    ],
  },
  {
    id: 'prod-crochet-shirt',
    slug: 'watermelon-cardigan',
    name: 'Watermelon Cardigan',
    category: 'apparel',
    price: 5000,
    shortDescription: 'Statement black-and-white checkered crochet cardigan with watermelon pockets.',
    description:
      'Crafted stitch by stitch with breathable cotton yarn—featuring bold monochrome checks, red-and-green trim, and playful watermelon granny-square pockets.',
    images: [
      '/images/products/watermelon-cardigan-1.jpg',
      '/images/products/watermelon-cardigan-2.jpg',
      '/images/products/watermelon-cardigan-3.jpg',
      '/images/products/watermelon-cardigan-4.jpg',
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
      '100% breathable soft arcylic yarn',
      'Hand-wash cold & lay flat to dry',
    ],
  },
  {
    id: 'prod-mesh-top',
    slug: 'crochet-spiderweb-bandana',
    name: 'Crochet Spiderweb Bandana',
    category: 'apparel',
    price: 1800,
    shortDescription:'Breezy deep maroon spiderweb-stitch crochet halter top.',
    description:
      'Lightweight open-weave crochet halter top with adjustable tie-back straps—perfect for layering over tees, camisoles, or festival outfits.',
    images: [
      '/images/products/mesh-top-1.jpg',
      '/images/products/mesh-top-2.jpg',
      '/images/products/mesh-top-3.jpg',
    ],
    prepTime: 'Min. 4–6 days',
    availability: 'made_to_order',
    variants: {
      label: 'Size',
      options: [{ name: 'Small' }, { name: 'Medium' }, { name: 'Large' }],
    },
    details: [
      'Adjustable tie straps for a custom fit',
      'Available in maroon, black, or custom shades',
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
    images: ['/images/products/black-gloves-1.jpg'],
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
    shortDescription: 'Huggable handmade brown crochet bear wearing cozy grey overalls.',
    description:
      'Ultra-soft handmade crochet teddy bear dressed in heather-grey overalls with child-safe details—perfect for room decor or gifting.',
    images: [
      '/images/products/crochet-bear-real-1.jpg',
      '/images/products/crochet-bear-real-2.jpg',
      '/images/products/crochet-bear-real-3.jpg',
    ],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    isFeatured: true,
    isMostSold: true,
    variants: {
      label: 'Overalls Color',
      options: [
        { name: 'Heather Grey', colorHex: '#8E9299' },
        { name: 'Denim Blue', colorHex: '#6C8EAD' },
      ],
    },
    details: [
      'Approx. 22 cm tall',
      'Stuffed with fluffy hypoallergenic fiberfill',
    ],
  },
  {
    id: 'prod-bunny-plushie',
    slug: 'crochet-bunny-plushie',
    name: 'Crochet Bunny Plushie',
    category: 'others',
    price: 1900,
    shortDescription: 'Fluffy white floppy-eared bunny holding a plum crochet heart.',
    description:
      'Sweet handmade white crochet bunny with long floppy ears, lavender ear ribbons, and a tiny stitched heart.',
    images: [
      '/images/products/bear-plushie-1.jpg',
      '/images/products/bunny-plushie-1.jpg',
      '/images/products/bunny-plushie-2.jpg',
    ],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    details: [
      'Soft baby-safe yarn & hypoallergenic stuffing',
      'Heart & ribbon colors customizable on WhatsApp',
    ],
  },
  {
    id: 'prod-flower-pot',
    slug: 'crochet-flower-pot',
    name: 'Crochet Flower Pot',
    category: 'others',
    price: 1500,
    shortDescription: 'Mini crochet flower pot overflowing with pastel pink & purple blooms.',
    description:
      'Our fan-favorite desk companion! Zero watering needed—brightens study tables, bookshelves, and office desks all year round.',
    images: [
      '/images/products/flower-pot-1.jpg',
      '/images/products/flower-pot-2.jpg',
    ],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    details: [
      'Weighted sturdy base so it sits upright on desks',
      'Customizable flower rim colors',
    ],
  },
  {
    id: 'prod-custom-bouquet-box',
    slug: 'mixed-bouquet',
    name: 'Mixed Flower Bouquet',
    category: 'flowers',
    price: 2500,
    shortDescription: 'Mix & match sunflowers, roses, and tulips in custom gift wrap.',
    description:
      'Want to combine sunflowers, roses, and pastel tulips into one custom bouquet? Pick this base option and finalize your exact mix on WhatsApp.',
    images: [
      '/images/products/mixed-bouquet-1.jpg',
      '/images/products/mixed-bouquet-2.jpg',
      '/images/products/mixed-bouquet-3.jpg',
      '/images/products/mixed-bouquet-4.jpg',
      '/images/products/mixed-bouquet-5.jpg',
      '/images/products/mixed-bouquet-6.jpg',
    ],
    prepTime: 'Min. 5–7 days',
    availability: 'made_to_order',
    details: [
      'Includes mix of sunflowers, roses & tulips with ribbon bow',
      'Final flower count & total agreed with Hani on WhatsApp',
    ],
  },
  {
    id: 'prod-bottle-cover',
    slug: 'crochet-bottle-cover-sleeve',
    name: 'Crochet Bottle Cover',
    category: 'others',
    price: 950,
    shortDescription: 'Insulated crochet water-bottle sleeve or crossbody bottle holder.',
    description:
      'Keep your water bottle or tumbler protected and easy to carry with a handmade striped sleeve or netted purple bottle sling.',
    images: [
      '/images/products/bottle-cover-1.jpg',
      '/images/products/bottle-holder-1.jpg',
    ],
    prepTime: 'Min. 2–3 days',
    availability: 'made_to_order',
    variants: {
      label: 'Design',
      options: [
        { name: 'Pink & Cream Striped Sleeve', colorHex: '#E989A8' },
        { name: 'Purple Netted Bottle Sling', colorHex: '#6E4C9E' },
      ],
    },
    details: [
      'Custom-sized for 500ml, 750ml, or 1L bottles',
      'Washable cotton yarn',
    ],
  },
  {
    id: 'prod-bookmarks',
    slug: 'handmade-crochet-headbands',
    name: 'Crochet Headbands',
    category: 'others',
    price: 550,
    shortDescription: 'Delicate striped bobble-stitch crochet bookmarks with tie ends.',
    description:
      'A thoughtful little gift for bookworms! Flat, soft crochet bookmarks in rich jewel tones that never crease pages.',
    images: ['/images/products/bookmarks-1.jpg'],
    prepTime: 'Min. 2–3 days',
    availability: 'made_to_order',
    details: [
      'Available in crimson, burgundy, terracotta, purple, and mustard',
      'Bundle discounts for book clubs & gift hampers',
    ],
  },
  {
    id: 'prod-baby-booties',
    slug: 'crochet-baby-booties',
    name: 'Handmade Crochet Baby Booties',
    category: 'apparel',
    price: 1200,
    shortDescription: 'Ultra-soft cream & cocoa crochet baby shoes with bow detail.',
    description:
      'Gentle, breathable baby booties made with extra-soft yarn—ideal for newborn gift boxes and baby showers.',
    images: ['/images/products/baby-booties-1.jpg'],
    prepTime: 'Min. 3–4 days',
    availability: 'made_to_order',
    details: [
      'Sized for 0–3, 3–6, or 6–12 months',
      'Custom color combinations available via DM',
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
