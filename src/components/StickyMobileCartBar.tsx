import { useEffect, useState } from 'preact/hooks';
import { ShoppingBag, ArrowRight } from 'lucide-preact';
import {
  getCartSnapshot,
  openCartDrawer,
  subscribeCart,
  type CartSnapshot,
} from '../lib/cart';
import { formatPrice } from '../data/products';

export default function StickyMobileCartBar() {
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

  if (cart.totalQuantity === 0) return null;

  return (
    <div class="fixed bottom-3 left-3 right-3 z-40 md:hidden">
      <button
        type="button"
        onClick={openCartDrawer}
        class="flex w-full items-center justify-between rounded-2xl bg-plum px-4 py-3 text-left text-cream shadow-lg ring-1 ring-white/15 transition active:scale-[0.99]"
      >
        <div class="flex items-center gap-3">
          <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-rose text-white">
            <ShoppingBag class="h-4 w-4" />
          </span>
          <div>
            <p class="text-xs font-medium text-dusty-pink">
              {cart.totalQuantity} {cart.totalQuantity === 1 ? 'item' : 'items'} in cart
            </p>
            <p class="text-sm font-bold text-white">
              Est. {formatPrice(cart.estimatedTotal)}
            </p>
          </div>
        </div>
        <span class="inline-flex items-center gap-1 rounded-full bg-rose px-3.5 py-1.5 text-xs font-semibold text-white">
          View Cart <ArrowRight class="h-3.5 w-3.5" />
        </span>
      </button>
    </div>
  );
}
