import { useEffect, useState } from 'preact/hooks';
import { ChevronLeft, ChevronRight } from 'lucide-preact';
import { formatPrice, type Product } from '../data/products';

interface HeroSlideshowProps {
  products: Product[];
}

export default function HeroSlideshow({ products }: HeroSlideshowProps) {
  const pMap = new Map(products.map((p) => [p.name, p]));

  // The 10 requested hero products
  const targetNames = [
    'Sunshine Sunflower Bouquet',
    'Spider-Man Crochet Bouquet',
    'Sunflower & Lily Bouquet',
    'Penguin Crochet Keychain',
    'Miffy Keychains',
    'Batman Crochet Keychain',
    'Ballerina Teddy Keychain',
    'Crochet Bear Plushie',
    'Mixed Flower Bouquet',
    'Crochet Bunny Plushie',
  ];

  const slideProducts = targetNames
    .map((name) => pMap.get(name))
    .filter(Boolean) as Product[];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || slideProducts.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((curr) => (curr + 1) % slideProducts.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, slideProducts.length]);

  const prev = () =>
    setCurrentIndex((curr) => (curr - 1 + slideProducts.length) % slideProducts.length);
  const next = () =>
    setCurrentIndex((curr) => (curr + 1) % slideProducts.length);

  const active = slideProducts[currentIndex];
  if (!active) return null;

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      class="relative mx-auto flex w-full max-w-[420px] flex-col items-center sm:max-w-[460px] lg:max-w-[500px]"
    >
      {/* Main Single Showcase Card matching mockup exactly */}
      <div class="relative aspect-square w-full overflow-hidden rounded-[2.5rem] border-4 border-white/90 bg-white shadow-soft transition-all duration-300">
        <a
          href={`/product/${active.slug}`}
          class="group block h-full w-full overflow-hidden"
        >
          <img
            key={active.id}
            src={active.images[0]}
            alt={active.name}
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Bottom Semi-Transparent Product Label Pill (as in reference mockup) */}
          <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-plum/70 px-4 py-2 text-white backdrop-blur-md transition group-hover:bg-rose/90 sm:bottom-5 sm:left-5 sm:right-5 sm:px-5 sm:py-2.5">
            <span class="truncate font-semibold text-xs sm:text-sm">
              {active.name}
            </span>
            <span class="shrink-0 text-xs text-white/90 font-medium">
              From {formatPrice(active.price)}
            </span>
          </div>
        </a>

        {/* Circular Floating Chevron Navigation Arrows (positioned on the left and right border edges as in mockup) */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous product"
          class="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-plum shadow-md backdrop-blur-sm transition hover:bg-white hover:scale-110 active:scale-95 cursor-pointer sm:left-4 sm:h-10 sm:w-10"
        >
          <ChevronLeft class="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next product"
          class="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-plum shadow-md backdrop-blur-sm transition hover:bg-white hover:scale-110 active:scale-95 cursor-pointer sm:right-4 sm:h-10 sm:w-10"
        >
          <ChevronRight class="h-5 w-5" />
        </button>
      </div>

      {/* Slide Indicator Dots Below Card */}
      <div class="mt-4 flex items-center justify-center gap-1.5">
        {slideProducts.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            class={`h-2 rounded-full transition-all duration-300 ${
              currentIndex === idx
                ? 'w-6 bg-rose'
                : 'w-2 bg-dusty-pink/40 hover:bg-dusty-pink/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
