export interface ReelItem {
  id: string;
  title: string;
  tag: string;
  poster: string;
  videoSrc: string;
  instagramUrl: string;
  caption: string;
}

export const REELS: ReelItem[] = [
  {
    id: 'reel-popup-ucp',
    title: 'Pop-Up Stall @ Takhleeq UCP',
    tag: 'Pop-Up Stall',
    poster: '/images/reels/reel-popup-ucp.jpg',
    videoSrc: '/videos/stall-highlights-takhleeq-ucp.mp4',
    instagramUrl: 'https://www.instagram.com/hanis_crochet_corner/',
    caption: 'Behind the scenes at our Takhleeq UCP pop-up stall in Lahore!',
  },
  {
    id: 'reel-popup-atoz',
    title: 'A to Z Pop-Up @ Fortress',
    tag: 'Pop-Up Stall',
    poster: '/images/reels/reel-popup-atoz.jpg',
    videoSrc: '/videos/stall-highlights-atoz-popup.mp4',
    instagramUrl: 'https://www.instagram.com/hanis_crochet_corner/',
    caption: 'Highlights from our Fortress Square Mall pop-up market.',
  },
  {
    id: 'reel-daisy-tote',
    title: 'Daisy Tote Close-Up',
    tag: 'Bestseller',
    poster: '/images/reels/reel-daisy-tote.jpg',
    videoSrc: '/videos/tote-daisy.mp4',
    instagramUrl: 'https://www.instagram.com/hanis_crochet_corner/',
    caption: 'Chunky stitches, cozy texture, and everyday durability.',
  },
  {
    id: 'reel-workshop-session',
    title: 'Crochet Workshop Session',
    tag: 'Workshop',
    poster: '/images/reels/reel-workshop-session.jpg',
    videoSrc: '/videos/stories/workshop-2.mp4',
    instagramUrl: 'https://www.instagram.com/hanis_crochet_corner/',
    caption: 'Teaching stitches, sharing yarn, and crafting together in Lahore.',
  },
  {
    id: 'reel-order-packing',
    title: 'Packing Custom Orders',
    tag: 'Order Packing',
    poster: '/images/reels/reel-order-packing.jpg',
    videoSrc: '/videos/stories/order-2.mp4',
    instagramUrl: 'https://www.instagram.com/hanis_crochet_corner/',
    caption: 'Wrapping custom bouquets and keychains with love before rider pickup.',
  },
  {
    id: 'reel-stall-bts',
    title: 'Stall Prep & Behind the Scenes',
    tag: 'Stall BTS',
    poster: '/images/reels/reel-stall-bts.jpg',
    videoSrc: '/videos/stall-bts.mp4',
    instagramUrl: 'https://www.instagram.com/hanis_crochet_corner/',
    caption: 'Setting up the table with handmade flowers, plushies, and keychains.',
  },
  {
    id: 'reel-customer-review',
    title: 'Customer Unboxing & Review',
    tag: 'Review',
    poster: '/images/reels/reel-customer-review.jpg',
    videoSrc: '/videos/stories/reviews-12.mp4',
    instagramUrl: 'https://www.instagram.com/hanis_crochet_corner/',
    caption: 'Seeing your reactions makes every stitch worth it ♡',
  },
  {
    id: 'reel-pr-unbox',
    title: 'PR Package Love',
    tag: 'PR & Unboxing',
    poster: '/images/reels/reel-pr-unbox.jpg',
    videoSrc: '/videos/stories/pr-2.mp4',
    instagramUrl: 'https://www.instagram.com/hanis_crochet_corner/',
    caption: 'Custom crochet gifts unboxed and loved by our community.',
  },
];
