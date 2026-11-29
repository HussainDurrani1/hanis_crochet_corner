export interface ReviewItem {
  id: string;
  customerName: string;
  city: string;
  itemPurchased: string;
  quote: string;
  sourceLabel: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    customerName: 'Amanullah Durrani',
    city: 'Instagram',
    itemPurchased: 'Crochet Apparel',
    quote: "Love it 😍❤️ can't wait for my sweater 🙌",
    sourceLabel: 'Instagram Comment',
  },
  {
    id: 'rev-2',
    customerName: 'Aabish Ijaz',
    city: 'Instagram',
    itemPurchased: 'Crochet Rose Bouquet',
    quote: 'This is soooo pretty 😍😍😍',
    sourceLabel: 'Instagram Comment',
  },
  {
    id: 'rev-3',
    customerName: 'Sara Umar',
    city: 'Lahore Workshop',
    itemPurchased: 'Crochet Workshop',
    quote: 'So creative you are MashaAllah',
    sourceLabel: 'Workshop Post',
  },
  {
    id: 'rev-4',
    customerName: 'Tahseen Fatima',
    city: 'Instagram',
    itemPurchased: 'Crochet Flowers',
    quote: "It's so lovely ❤️",
    sourceLabel: 'Instagram Comment',
  },
  {
    id: 'rev-5',
    customerName: 'M. Bilal Ahmad Durrani',
    city: 'Instagram',
    itemPurchased: 'Crochet Apparel',
    quote: 'Too Good 😍',
    sourceLabel: 'Instagram Comment',
  },
  {
    id: 'rev-6',
    customerName: 'Verified Customer',
    city: 'Instagram DM',
    itemPurchased: 'Sunflower Bouquet',
    quote: "I'm in LOVE with this 😭❤️ the prices are sooo reasonable and I absolutely recommend this ☺️🌸",
    sourceLabel: 'Instagram Story Review',
  },
  {
    id: 'rev-7',
    customerName: 'Instagram Community',
    city: 'Instagram',
    itemPurchased: 'Handmade Collection',
    quote: 'All of them are my Favvvvv😍😍😍😍',
    sourceLabel: 'Instagram Comment',
  },
];
