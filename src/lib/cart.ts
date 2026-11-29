import { SITE_CONFIG } from '../config/site.ts';
import { getProductById, type Product } from '../data/products.ts';

export const CART_STORAGE_KEY = 'hanis_crochet_cart_v1';
const MS_PER_DAY = 24 * 60 * 60 * 1000;

export interface StoredCartItem {
  productId: string;
  variant?: string;
  quantity: number;
  addedPrice: number;
}

export interface StoredCartPayload {
  version: 1;
  updatedAt: number;
  expiresAt: number;
  items: StoredCartItem[];
}

export interface HydratedCartItem extends StoredCartItem {
  key: string;
  name: string;
  slug: string;
  image: string;
  currentPrice: number;
  lineTotal: number;
  prepTime: string;
  isUnavailable: boolean;
  priceChanged: boolean;
}

export interface CartSnapshot {
  items: HydratedCartItem[];
  availableCount: number;
  totalQuantity: number;
  estimatedTotal: number;
  hasUnavailableItems: boolean;
  expiresAt: number | null;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function getCartItemKey(productId: string, variant?: string): string {
  return `${productId}::${variant ?? 'default'}`;
}

export function computeExpiry(now = Date.now(), ttlDays = SITE_CONFIG.cartTtlDays): number {
  return now + ttlDays * MS_PER_DAY;
}

export function readStoredCart(
  storage: StorageLike | null,
  now = Date.now()
): StoredCartPayload {
  if (!storage) {
    return { version: 1, updatedAt: now, expiresAt: computeExpiry(now), items: [] };
  }

  try {
    const raw = storage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return { version: 1, updatedAt: now, expiresAt: computeExpiry(now), items: [] };
    }

    const parsed = JSON.parse(raw) as Partial<StoredCartPayload>;
    if (
      parsed.version !== 1 ||
      typeof parsed.expiresAt !== 'number' ||
      !Array.isArray(parsed.items)
    ) {
      storage.removeItem(CART_STORAGE_KEY);
      return { version: 1, updatedAt: now, expiresAt: computeExpiry(now), items: [] };
    }

    if (now > parsed.expiresAt) {
      storage.removeItem(CART_STORAGE_KEY);
      return { version: 1, updatedAt: now, expiresAt: computeExpiry(now), items: [] };
    }

    const sanitizedItems: StoredCartItem[] = parsed.items
      .filter(
        (item): item is StoredCartItem =>
          Boolean(item) &&
          typeof item.productId === 'string' &&
          typeof item.quantity === 'number' &&
          Number.isFinite(item.quantity) &&
          item.quantity > 0 &&
          typeof item.addedPrice === 'number'
      )
      .map((item) => ({
        productId: item.productId,
        variant: typeof item.variant === 'string' && item.variant ? item.variant : undefined,
        quantity: Math.min(99, Math.max(1, Math.floor(item.quantity))),
        addedPrice: item.addedPrice,
      }));

    return {
      version: 1,
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : now,
      expiresAt: parsed.expiresAt,
      items: sanitizedItems,
    };
  } catch {
    storage.removeItem(CART_STORAGE_KEY);
    return { version: 1, updatedAt: now, expiresAt: computeExpiry(now), items: [] };
  }
}

export function writeStoredCart(
  storage: StorageLike | null,
  items: StoredCartItem[],
  now = Date.now(),
  ttlDays = SITE_CONFIG.cartTtlDays
): StoredCartPayload {
  const payload: StoredCartPayload = {
    version: 1,
    updatedAt: now,
    expiresAt: computeExpiry(now, ttlDays),
    items,
  };

  if (storage) {
    if (items.length === 0) {
      storage.removeItem(CART_STORAGE_KEY);
    } else {
      storage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
    }
  }

  return payload;
}

export function rehydrateCart(
  payload: StoredCartPayload,
  lookupProduct: (id: string) => Product | undefined = getProductById
): CartSnapshot {
  const hydrated: HydratedCartItem[] = payload.items.map((item) => {
    const product = lookupProduct(item.productId);
    if (!product || product.availability === 'unavailable') {
      return {
        ...item,
        key: getCartItemKey(item.productId, item.variant),
        name: product?.name ?? 'Unavailable Item',
        slug: product?.slug ?? '',
        image: product?.images[0] ?? '/images/products/rose-bouquet-1.jpg',
        currentPrice: item.addedPrice,
        lineTotal: 0,
        prepTime: product?.prepTime ?? 'Unavailable',
        isUnavailable: true,
        priceChanged: false,
      };
    }

    const currentPrice = product.price;
    return {
      ...item,
      key: getCartItemKey(item.productId, item.variant),
      name: product.name,
      slug: product.slug,
      image: product.images[0] ?? '/images/products/rose-bouquet-1.jpg',
      currentPrice,
      lineTotal: currentPrice * item.quantity,
      prepTime: product.prepTime,
      isUnavailable: false,
      priceChanged: item.addedPrice !== currentPrice,
    };
  });

  const availableItems = hydrated.filter((i) => !i.isUnavailable);
  const totalQuantity = hydrated.reduce((sum, item) => sum + item.quantity, 0);
  const availableCount = availableItems.reduce((sum, item) => sum + item.quantity, 0);
  const estimatedTotal = availableItems.reduce((sum, item) => sum + item.lineTotal, 0);

  return {
    items: hydrated,
    availableCount,
    totalQuantity,
    estimatedTotal,
    hasUnavailableItems: hydrated.some((i) => i.isUnavailable),
    expiresAt: payload.items.length > 0 ? payload.expiresAt : null,
  };
}

// --- Browser Reactive Store & UI Coordination ---

type Listener = () => void;
const cartListeners = new Set<Listener>();
const uiListeners = new Set<Listener>();

export interface WhatsAppCheckoutContext {
  mode: 'buy_now' | 'cart';
  items: HydratedCartItem[];
  estimatedTotal: number;
}

let drawerOpen = false;
let whatsappModalContext: WhatsAppCheckoutContext | null = null;

function getBrowserStorage(): StorageLike | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function notifyCart() {
  cartListeners.forEach((fn) => fn());
}

function notifyUi() {
  uiListeners.forEach((fn) => fn());
}

export function getCartSnapshot(): CartSnapshot {
  const payload = readStoredCart(getBrowserStorage());
  return rehydrateCart(payload);
}

export function addItemToCart(
  productId: string,
  quantity = 1,
  variant?: string
): CartSnapshot {
  const product = getProductById(productId);
  if (!product || product.availability === 'unavailable') {
    return getCartSnapshot();
  }

  const storage = getBrowserStorage();
  const payload = readStoredCart(storage);
  const targetKey = getCartItemKey(productId, variant);
  const safeQty = Math.min(99, Math.max(1, Math.floor(quantity)));

  const existingIndex = payload.items.findIndex(
    (item) => getCartItemKey(item.productId, item.variant) === targetKey
  );

  const nextItems = [...payload.items];
  if (existingIndex >= 0) {
    const existing = nextItems[existingIndex];
    nextItems[existingIndex] = {
      ...existing,
      quantity: Math.min(99, existing.quantity + safeQty),
      addedPrice: product.price,
    };
  } else {
    nextItems.push({
      productId,
      variant: variant || undefined,
      quantity: safeQty,
      addedPrice: product.price,
    });
  }

  const saved = writeStoredCart(storage, nextItems);
  notifyCart();
  return rehydrateCart(saved);
}

export function updateCartItemQuantity(key: string, quantity: number): CartSnapshot {
  const storage = getBrowserStorage();
  const payload = readStoredCart(storage);
  let nextItems: StoredCartItem[];

  if (quantity <= 0) {
    nextItems = payload.items.filter(
      (item) => getCartItemKey(item.productId, item.variant) !== key
    );
  } else {
    const safeQty = Math.min(99, Math.floor(quantity));
    nextItems = payload.items.map((item) =>
      getCartItemKey(item.productId, item.variant) === key
        ? { ...item, quantity: safeQty }
        : item
    );
  }

  const saved = writeStoredCart(storage, nextItems);
  notifyCart();
  return rehydrateCart(saved);
}

export function removeCartItem(key: string): CartSnapshot {
  return updateCartItemQuantity(key, 0);
}

export function clearCart(): CartSnapshot {
  const saved = writeStoredCart(getBrowserStorage(), []);
  notifyCart();
  return rehydrateCart(saved);
}

export function subscribeCart(listener: Listener): () => void {
  cartListeners.add(listener);
  return () => cartListeners.delete(listener);
}

// --- UI Modal & Drawer Controls ---

export function getUiState() {
  return {
    drawerOpen,
    whatsappModalContext,
  };
}

export function openCartDrawer() {
  drawerOpen = true;
  notifyUi();
}

export function closeCartDrawer() {
  drawerOpen = false;
  notifyUi();
}

export function openWhatsAppCheckout(context: WhatsAppCheckoutContext) {
  drawerOpen = false;
  whatsappModalContext = context;
  notifyUi();
}

export function closeWhatsAppCheckout() {
  whatsappModalContext = null;
  notifyUi();
}

export function subscribeUi(listener: Listener): () => void {
  uiListeners.add(listener);
  return () => uiListeners.delete(listener);
}
