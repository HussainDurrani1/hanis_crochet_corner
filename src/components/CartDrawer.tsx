import { useEffect, useState } from 'preact/hooks';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  MessageCircle,
  AlertCircle,
} from 'lucide-preact';
import {
  clearCart,
  closeCartDrawer,
  getCartSnapshot,
  getUiState,
  openWhatsAppCheckout,
  removeCartItem,
  subscribeCart,
  subscribeUi,
  updateCartItemQuantity,
  type CartSnapshot,
} from '../lib/cart';
import { formatPrice } from '../data/products';
import { SITE_CONFIG } from '../config/site';

export default function CartDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [cart, setCart] = useState<CartSnapshot>({
    items: [],
    availableCount: 0,
    totalQuantity: 0,
    estimatedTotal: 0,
    hasUnavailableItems: false,
    expiresAt: null,
  });

  useEffect(() => {
    setCart(getCartSnapshot());
    setIsOpen(getUiState().drawerOpen);

    const unsubCart = subscribeCart(() => setCart(getCartSnapshot()));
    const unsubUi = subscribeUi(() => setIsOpen(getUiState().drawerOpen));
    return () => {
      unsubCart();
      unsubUi();
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCartDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const availableItems = cart.items.filter((item) => !item.isUnavailable);

  const handleCheckout = () => {
    if (availableItems.length === 0) return;
    openWhatsAppCheckout({
      mode: 'cart',
      items: availableItems,
      estimatedTotal: cart.estimatedTotal,
    });
  };

  return (
    <div
      class="fixed inset-0 z-50 flex justify-end bg-plum/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCartDrawer();
      }}
    >
      <div class="flex h-full w-full max-w-md flex-col bg-cream shadow-2xl">
        {/* Header */}
        <div class="flex items-center justify-between border-b border-dusty-pink/25 px-5 py-4">
          <div class="flex items-center gap-2.5">
            <ShoppingBag class="h-5 w-5 text-rose" />
            <h2 class="font-display text-3xl font-bold text-plum">
              Your Cart ({cart.totalQuantity})
            </h2>
          </div>
          <div class="flex items-center gap-2">
            {cart.items.length > 0 && (
              <button
                type="button"
                onClick={() => clearCart()}
                class="rounded-full px-2.5 py-1 text-xs font-medium text-plum-muted transition hover:bg-dusty-pink/15 hover:text-rose"
              >
                Clear Cart
              </button>
            )}
            <button
              type="button"
              onClick={closeCartDrawer}
              aria-label="Close cart"
              class="rounded-full p-2 text-plum transition hover:bg-lavender/60"
            >
              <X class="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div class="flex-1 overflow-y-auto px-5 py-4">
          {cart.items.length === 0 ? (
            <div class="flex h-full flex-col items-center justify-center py-12 text-center">
              <div class="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-lavender/70 text-rose">
                <ShoppingBag class="h-8 w-8" />
              </div>
              <p class="font-display text-2xl font-bold text-plum">
                Your cart is empty
              </p>
              <p class="mt-1 max-w-xs text-sm text-plum-muted">
                Browse our handmade bouquets, bags, keychains &amp; gifts to add your favorites!
              </p>
              <a
                href="/shop"
                onClick={closeCartDrawer}
                class="mt-5 inline-flex items-center justify-center rounded-full bg-rose px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-dark"
              >
                Explore Collection
              </a>
            </div>
          ) : (
            <ul class="space-y-3.5">
              {cart.items.map((item) => (
                <li
                  key={item.key}
                  class={`flex gap-3.5 rounded-2xl border p-3 transition ${
                    item.isUnavailable
                      ? 'border-rose/30 bg-rose/5 opacity-80'
                      : 'border-dusty-pink/25 bg-white shadow-sm'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    class="h-20 w-20 shrink-0 rounded-xl bg-cream object-cover"
                    loading="lazy"
                  />
                  <div class="flex min-w-0 flex-1 flex-col justify-between">
                    <div class="flex items-start justify-between gap-2">
                      <div class="min-w-0">
                        <a
                          href={item.slug ? `/product/${item.slug}` : '/shop'}
                          onClick={closeCartDrawer}
                          class="block truncate text-sm font-bold text-plum hover:text-rose"
                        >
                          {item.name}
                        </a>
                        {item.variant && (
                          <p class="text-xs text-plum-muted">{item.variant}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeCartItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        class="rounded-full p-1 text-plum-muted transition hover:bg-rose/10 hover:text-rose"
                      >
                        <Trash2 class="h-4 w-4" />
                      </button>
                    </div>

                    {item.isUnavailable ? (
                      <div class="mt-2 flex items-center gap-1.5 text-xs font-semibold text-rose">
                        <AlertCircle class="h-3.5 w-3.5 shrink-0" />
                        <span>Currently unavailable — excluded from total</span>
                      </div>
                    ) : (
                      <div class="mt-2 flex items-center justify-between gap-2">
                        <div>
                          <p class="text-xs font-semibold text-plum">
                            {formatPrice(item.currentPrice)}
                            {item.quantity > 1 && (
                              <span class="font-normal text-plum-muted"> each</span>
                            )}
                          </p>
                          {item.priceChanged && (
                            <p class="text-[11px] text-rose">
                              Estimate updated from {formatPrice(item.addedPrice)}
                            </p>
                          )}
                        </div>

                        <div class="inline-flex items-center rounded-full border border-dusty-pink/40 bg-cream px-1 py-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartItemQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            class="rounded-full p-1 text-plum transition hover:bg-dusty-pink/20"
                          >
                            <Minus class="h-3.5 w-3.5" />
                          </button>
                          <span class="min-w-[1.5rem] text-center text-xs font-bold text-plum">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartItemQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            class="rounded-full p-1 text-plum transition hover:bg-dusty-pink/20"
                          >
                            <Plus class="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.items.length > 0 && (
          <div class="border-t border-dusty-pink/25 bg-white px-5 py-4">
            <div class="flex items-center justify-between text-base font-bold text-plum">
              <span>Estimated Total</span>
              <span class="text-lg text-rose">
                {formatPrice(cart.estimatedTotal)}
              </span>
            </div>
            <p class="mt-1 text-xs text-plum-muted">
              {SITE_CONFIG.deliveryNote}
            </p>
            <p class="mt-0.5 text-[11px] text-plum-muted">
              Cart saved on this device for {SITE_CONFIG.cartTtlDays} days.
            </p>

            <button
              type="button"
              disabled={availableItems.length === 0}
              onClick={handleCheckout}
              class="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-rose px-5 py-3 text-sm font-bold text-white shadow-card transition hover:bg-rose-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <MessageCircle class="h-4 w-4" />
              Proceed to WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
