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
    customerName: 'Ayesha K.',
    city: 'Lahore',
    itemPurchased: 'Crochet Rose Bouquet',
    quote:
      'Ordered a pink & cream rose bouquet for my best friend’s birthday — it looked even prettier in person and the wrapping was so neat!',
    sourceLabel: 'Instagram DM Review',
  },
  {
    id: 'rev-2',
    customerName: 'Zainab R.',
    city: 'Islamabad',
    itemPurchased: 'Daisy Crochet Tote Bag',
    quote:
      'Super sturdy for uni notebooks and arrived safely in Islamabad! Hani kept me updated with photos before sending it out.',
    sourceLabel: 'WhatsApp Review',
  },
  {
    id: 'rev-3',
    customerName: 'Maham S.',
    city: 'Lahore (Pop-up Stall)',
    itemPurchased: 'Sunflower Keychain & Coaster',
    quote:
      'Picked up two sunflower keychains at the UCP stall and immediately ordered a custom bouquet the next week. Adorable work!',
    sourceLabel: 'Pop-up Customer',
  },
  {
    id: 'rev-4',
    customerName: 'Hira T.',
    city: 'Karachi',
    itemPurchased: 'Crochet Bear Plushie',
    quote:
      'The softest yarn and sweetest packaging. Worth every rupee and the delivery across cities was super smooth.',
    sourceLabel: 'Instagram Story Tag',
  },
];
