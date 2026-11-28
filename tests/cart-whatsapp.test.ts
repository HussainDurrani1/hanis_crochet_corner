import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  CART_STORAGE_KEY,
  readStoredCart,
  writeStoredCart,
  rehydrateCart,
  type StorageLike,
} from '../src/lib/cart.ts';
import {
  buildWhatsAppUrl,
  formatBuyNowMessage,
  formatCartCheckoutMessage,
} from '../src/lib/whatsapp.ts';
import type { Product } from '../src/data/products.ts';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, value),
    removeItem: (key) => {
      map.delete(key);
    },
  };
}

describe('Cart Persistence & Rehydration', () => {
  it('persists cart items and clears automatically after TTL expires', () => {
    const storage = createMemoryStorage();
    const t0 = 1_700_000_000_000;

    writeStoredCart(
      storage,
      [{ productId: 'prod-rose-bouquet', quantity: 2, addedPrice: 2500 }],
      t0,
      14
    );

    const beforeExpiry = readStoredCart(storage, t0 + 13 * 24 * 60 * 60 * 1000);
    assert.equal(beforeExpiry.items.length, 1);
    assert.equal(beforeExpiry.items[0].quantity, 2);

    const afterExpiry = readStoredCart(storage, t0 + 15 * 24 * 60 * 60 * 1000);
    assert.equal(afterExpiry.items.length, 0);
    assert.equal(storage.getItem(CART_STORAGE_KEY), null);
  });

  it('rehydrates live prices, flags price changes, and excludes unavailable items from totals', () => {
    const mockCatalog: Record<string, Product> = {
      'prod-a': {
        id: 'prod-a',
        slug: 'prod-a',
        name: 'Crochet Rose Bouquet',
        category: 'flowers',
        price: 2700,
        shortDescription: '',
        description: '',
        images: ['/img.svg'],
        prepTime: '3 days',
        availability: 'available',
        details: [],
      },
      'prod-b': {
        id: 'prod-b',
        slug: 'prod-b',
        name: 'Sold Out Item',
        category: 'others',
        price: 500,
        shortDescription: '',
        description: '',
        images: ['/img.svg'],
        prepTime: 'Unavailable',
        availability: 'unavailable',
        details: [],
      },
    };

    const hydrated = rehydrateCart(
      {
        version: 1,
        updatedAt: 100,
        expiresAt: 9999999999999,
        items: [
          { productId: 'prod-a', quantity: 2, addedPrice: 2500 },
          { productId: 'prod-b', quantity: 1, addedPrice: 500 },
        ],
      },
      (id) => mockCatalog[id]
    );

    assert.equal(hydrated.items.length, 2);
    assert.equal(hydrated.items[0].priceChanged, true);
    assert.equal(hydrated.items[0].currentPrice, 2700);
    assert.equal(hydrated.items[1].isUnavailable, true);
    assert.equal(hydrated.hasUnavailableItems, true);
    assert.equal(hydrated.estimatedTotal, 5400);
    assert.equal(hydrated.availableCount, 2);
  });
});

describe('WhatsApp Message & URL Builder', () => {
  it('formats Buy Now message and encodes wa.me URL properly', () => {
    const msg = formatBuyNowMessage({
      name: 'Crochet Rose Bouquet',
      quantity: 1,
      unitPrice: 2500,
      variant: 'Dusty Pink & Cream',
    });

    assert.match(msg, /Crochet Rose Bouquet \(Dusty Pink & Cream\)/);
    assert.match(msg, /Quantity: 1/);
    assert.match(msg, /Rs\. 2,500/);

    const url = buildWhatsAppUrl(msg, '+92-300-1234567');
    assert.ok(url.startsWith('https://wa.me/923001234567?text='));
    assert.ok(url.includes(encodeURIComponent('Crochet Rose Bouquet')));
  });

  it('formats multi-item Cart Checkout message with estimated total', () => {
    const msg = formatCartCheckoutMessage(
      [
        { name: 'Crochet Rose Bouquet', quantity: 1, unitPrice: 2500 },
        { name: 'Sunflower Keychain', quantity: 2, unitPrice: 450 },
      ],
      3400
    );

    assert.match(msg, /Crochet Rose Bouquet/);
    assert.match(msg, /Sunflower Keychain/);
    assert.match(msg, /Rs\. 450 each/);
    assert.match(msg, /Estimated Total: Rs\. 3,400/);
  });
});
