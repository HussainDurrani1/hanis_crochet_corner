import { useEffect, useState } from 'preact/hooks';
import {
  ShoppingBag,
  MessageCircle,
  Minus,
  Plus,
  Check,
  Clock,
  ChevronDown,
} from 'lucide-preact';
import { formatPrice, type Product } from '../data/products';
import {
  addItemToCart,
  openCartDrawer,
  openWhatsAppCheckout,
} from '../lib/cart';
import { SITE_CONFIG } from '../config/site';
import { trackEvent } from '../lib/analytics';

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(
    product.variants?.options[0]?.name
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    trackEvent('view_product', { productId: product.id, slug: product.slug });
  }, [product.id, product.slug]);

  const handleAddToCart = () => {
    addItemToCart(product.id, quantity, selectedVariant);
    trackEvent('add_to_cart', {
      productId: product.id,
      quantity,
      variant: selectedVariant,
      source: 'product_detail',
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuyNow = () => {
    openWhatsAppCheckout({
      mode: 'buy_now',
      estimatedTotal: product.price * quantity,
      items: [
        {
          productId: product.id,
          variant: selectedVariant,
          quantity,
          addedPrice: product.price,
          key: `${product.id}::${selectedVariant ?? 'default'}`,
          name: product.name,
          slug: product.slug,
          image: product.images[0],
          currentPrice: product.price,
          lineTotal: product.price * quantity,
          prepTime: product.prepTime,
          isUnavailable: false,
          priceChanged: false,
        },
      ],
    });
  };

  return (
    <div class="grid gap-8 md:grid-cols-2 md:items-start lg:gap-12">
      {/* Gallery Column */}
      <div class="space-y-3">
        <div class="relative aspect-square overflow-hidden rounded-3xl border border-dusty-pink/25 bg-white shadow-sm">
          <img
            src={product.images[activeImage] ?? product.images[0]}
            alt={`${product.name} — view ${activeImage + 1}`}
            class="h-full w-full object-cover"
          />
          <span class="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-plum shadow-sm">
            <Clock class="h-3.5 w-3.5 text-rose" />
            {product.prepTime}
          </span>
        </div>

        {product.images.length > 1 && (
          <div class="flex gap-2.5 overflow-x-auto pb-1">
            {product.images.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImage(idx)}
                aria-label={`View image ${idx + 1}`}
                class={`h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 transition sm:h-20 sm:w-20 ${
                  activeImage === idx
                    ? 'border-rose shadow-sm'
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  class="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info & Action Column */}
      <div class="space-y-5">
        <div>
          <span class="inline-block rounded-full bg-lavender/70 px-3 py-1 text-xs font-semibold capitalize text-plum">
            {product.category}
          </span>
          <h1 class="mt-2 font-display text-4xl font-bold text-plum sm:text-5xl">
            {product.name}
          </h1>
          <div class="mt-2 flex flex-wrap items-baseline gap-2.5">
            <span class="text-2xl font-extrabold text-rose">
              From {formatPrice(product.price)}
            </span>
            <span class="rounded-full bg-dusty-pink/20 px-2.5 py-0.5 text-xs font-semibold text-plum">
              Estimate &amp; Negotiable ♡
            </span>
          </div>
          <p class="mt-3 text-sm leading-relaxed text-plum-muted sm:text-base">
            {product.description}
          </p>
        </div>

        <div class="rounded-2xl border border-dusty-pink/30 bg-white/80 p-3.5 text-xs leading-relaxed text-plum-muted">
          <strong class="text-plum">Note:</strong> {SITE_CONFIG.priceDisclaimer}{' '}
          {SITE_CONFIG.deliveryNote}
        </div>

        {/* Variants */}
        {product.variants && (
          <div>
            <p class="mb-2 text-xs font-bold uppercase tracking-wide text-plum">
              {product.variants.label}:{' '}
              <span class="font-semibold text-rose">{selectedVariant}</span>
            </p>
            <div class="flex flex-wrap gap-2">
              {product.variants.options.map((opt) => {
                const isSelected = selectedVariant === opt.name;
                return (
                  <button
                    key={opt.name}
                    type="button"
                    onClick={() => setSelectedVariant(opt.name)}
                    class={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                      isSelected
                        ? 'border-rose bg-rose/10 text-rose'
                        : 'border-dusty-pink/35 bg-white text-plum hover:bg-lavender/40'
                    }`}
                  >
                    {opt.colorHex && (
                      <span
                        class="h-3.5 w-3.5 rounded-full border border-plum/20"
                        style={{ backgroundColor: opt.colorHex }}
                      />
                    )}
                    {opt.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quantity */}
        <div class="flex items-center gap-4">
          <span class="text-xs font-bold uppercase tracking-wide text-plum">
            Quantity
          </span>
          <div class="inline-flex items-center rounded-full border border-dusty-pink/40 bg-white px-2 py-1">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              class="rounded-full p-1.5 text-plum transition hover:bg-lavender/50"
            >
              <Minus class="h-4 w-4" />
            </button>
            <span class="min-w-[2rem] text-center text-sm font-bold text-plum">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(99, q + 1))}
              aria-label="Increase quantity"
              class="rounded-full p-1.5 text-plum transition hover:bg-lavender/50"
            >
              <Plus class="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div class="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleAddToCart}
            class="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-rose px-6 py-3.5 text-sm font-bold text-white shadow-card transition hover:bg-rose-dark"
          >
            {addedFeedback ? (
              <>
                <Check class="h-4 w-4" /> Added to Cart!
              </>
            ) : (
              <>
                <ShoppingBag class="h-4 w-4" /> Add to Cart
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            class="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-whatsapp bg-white px-6 py-3.5 text-sm font-bold text-whatsapp transition hover:bg-whatsapp hover:text-white"
          >
            <MessageCircle class="h-4 w-4" /> Buy Now on WhatsApp
          </button>
        </div>

        {addedFeedback && (
          <button
            type="button"
            onClick={openCartDrawer}
            class="text-xs font-semibold text-rose underline underline-offset-4"
          >
            Open Cart Drawer →
          </button>
        )}

        {/* Accordions */}
        <div class="divide-y divide-dusty-pink/25 rounded-2xl border border-dusty-pink/25 bg-white">
          <details open class="group p-4">
            <summary class="flex cursor-pointer list-none items-center justify-between text-sm font-bold text-plum">
              Product Details
              <ChevronDown class="h-4 w-4 text-plum-muted transition group-open:rotate-180" />
            </summary>
            <ul class="mt-2.5 list-disc space-y-1 pl-5 text-xs text-plum-muted">
              {product.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </details>

          <details class="group p-4">
            <summary class="flex cursor-pointer list-none items-center justify-between text-sm font-bold text-plum">
              Customization &amp; Yarn Colors
              <ChevronDown class="h-4 w-4 text-plum-muted transition group-open:rotate-180" />
            </summary>
            <p class="mt-2 text-xs leading-relaxed text-plum-muted">
              Want a different color combo, flower count, or gift wrapping? Just tap Buy Now or message Hani on WhatsApp/Instagram DM — she shares yarn options and progress photos before finalizing.
            </p>
          </details>

          <details class="group p-4">
            <summary class="flex cursor-pointer list-none items-center justify-between text-sm font-bold text-plum">
              Prep Time &amp; Delivery Across Pakistan
              <ChevronDown class="h-4 w-4 text-plum-muted transition group-open:rotate-180" />
            </summary>
            <p class="mt-2 text-xs leading-relaxed text-plum-muted">
              Estimated making time: <strong class="text-plum">{product.prepTime}</strong>. Delivery within Lahore (rider apps) and nationwide courier across Pakistan are arranged separately on chat.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
}
