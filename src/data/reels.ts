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
    title: 'Pop-up Stall Highlights',
    tag: 'Pop-Up Event',
    poster: '/images/products/rose-bouquet-1.svg',
    videoSrc: '/videos/reel-popup.mp4',
    instagramUrl: 'https://www.instagram.com/hanis_crochet_corner/',
    caption: 'Behind the scenes at our university pop-up stall in Lahore!',
  },
  {
    id: 'reel-bouquet-wrap',
    title: 'Packing a Tulip Bouquet',
    tag: 'Packaging',
    poster: '/images/products/tulip-bouquet-1.svg',
    videoSrc: '/videos/reel-packing.mp4',
    instagramUrl: 'https://www.instagram.com/hanis_crochet_corner/',
    caption: 'Wrapping custom pastel tulips with love before rider pickup.',
  },
  {
    id: 'reel-daisy-tote',
    title: 'Daisy Tote Close-Up',
    tag: 'Bestseller',
    poster: '/images/products/daisy-tote-1.svg',
    videoSrc: '/videos/reel-tote.mp4',
    instagramUrl: 'https://www.instagram.com/hanis_crochet_corner/',
    caption: 'Chunky stitches, cozy texture, and everyday durability.',
  },
  {
    id: 'reel-customer-unbox',
    title: 'Customer Unboxing Love',
    tag: 'Review',
    poster: '/images/products/bear-plushie-1.svg',
    videoSrc: '/videos/reel-unbox.mp4',
    instagramUrl: 'https://www.instagram.com/hanis_crochet_corner/',
    caption: 'Seeing your reactions makes every stitch worth it ♡',
  },
];
