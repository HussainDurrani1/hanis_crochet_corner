import { useEffect, useState } from 'preact/hooks';
import { ShoppingBag } from 'lucide-preact';
import {
  getCartSnapshot,
  openCartDrawer,
  subscribeCart,
  type CartSnapshot,
} from '../lib/cart';

export default function CartHeaderButton() {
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
    return subscribeCart(() => setCart(getCartSnapshot()));
  }, []);

  return (
    <button
      type="button"
      onClick={openCartDrawer}
      aria-label={`Open shopping cart (${cart.totalQuantity} items)`}
      class="relative inline-flex items-center justify-center rounded-full bg-white/90 p-2.5 text-plum shadow-sm ring-1 ring-dusty-pink/30 transition hover:bg-lavender/50 focus:outline-none focus:ring-2 focus:ring-rose"
    >
      <ShoppingBag class="h-5 w-5" />
      {cart.totalQuantity > 0 && (
        <span
          data-testid="cart-badge"
          class="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-rose px-1 text-[11px] font-bold text-white shadow-sm"
        >
          {cart.totalQuantity}
        </span>
      )}
    </button>
  );
}
