import { useEffect, useRef, useState } from 'preact/hooks';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-preact';
import { formatPrice, type Product } from '../data/products';

interface MostSoldCarouselProps {
  products: Product[];
}

export default function MostSoldCarousel({ products }: MostSoldCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const movedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate list once for seamless infinite horizontal auto-scroll
  const loopItems = [...products, ...products];

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || products.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 38;

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!pausedRef.current && !draggingRef.current) {
        el.scrollLeft += speedPxPerSec * dt;
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [products.length]);

  const setPaused = (val: boolean) => {
    pausedRef.current = val;
    setIsPaused(val);
  };

  const scrollByAmount = (delta: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const handlePointerDown = (e: PointerEvent) => {
    const el = scrollerRef.current;
    if (!el) return;
    // Allow native touch scrolling on touch devices without hijacking
    if (e.pointerType === 'touch') {
      setPaused(true);
      return;
    }
    draggingRef.current = true;
    movedRef.current = false;
    startXRef.current = e.clientX;
    startScrollLeftRef.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent) => {
    if (!draggingRef.current || !scrollerRef.current) return;
    const dx = e.clientX - startXRef.current;
    if (Math.abs(dx) > 6) {
      movedRef.current = true;
    }
    scrollerRef.current.scrollLeft = startScrollLeftRef.current - dx;
  };

  const handlePointerUp = (e: PointerEvent) => {
    if (!draggingRef.current || !scrollerRef.current) return;
    draggingRef.current = false;
    try {
      scrollerRef.current.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if not captured
    }
  };

  return (
    <section
      aria-label="Most Sold Products"
      class="relative mx-auto max-w-6xl px-4 py-8 sm:px-6"
    >
      <div class="mb-4 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-rose/10 text-rose">
            <Flame class="h-4 w-4" />
          </span>
          <div>
            <h2 class="font-display text-3xl font-bold leading-none text-plum sm:text-4xl">
              Most Sold Favorites
            </h2>
            <p class="mt-0.5 text-xs text-plum-muted sm:text-sm">
              Drag or tap arrows to browse • Click any piece to view details
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount(-260)}
            aria-label="Scroll most sold left"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-dusty-pink/35 bg-white text-plum shadow-sm transition hover:bg-lavender/50"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(260)}
            aria-label="Scroll most sold right"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-dusty-pink/35 bg-white text-plum shadow-sm transition hover:bg-lavender/50"
          >
            <ChevronRight class="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setTimeout(() => setPaused(false), 1800)}
        onFocusIn={() => setPaused(true)}
        onFocusOut={() => setPaused(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        class="no-scrollbar flex cursor-grab select-none gap-4 overflow-x-auto pb-2 active:cursor-grabbing"
      >
        {loopItems.map((product, index) => (
          <a
            key={`${product.id}-${index}`}
            href={`/product/${product.slug}`}
            draggable={false}
            onClick={(e) => {
              if (movedRef.current) {
                e.preventDefault();
                movedRef.current = false;
              }
            }}
            class="group w-52 shrink-0 overflow-hidden rounded-3xl border border-dusty-pink/25 bg-white p-2.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-card sm:w-56"
          >
            <div class="relative aspect-square overflow-hidden rounded-2xl bg-cream">
              <img
                src={product.images[0]}
                alt={product.name}
                draggable={false}
                loading="lazy"
                class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span class="absolute left-2 top-2 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-rose shadow-sm">
                Bestseller
              </span>
            </div>
            <div class="px-1 pb-1 pt-2.5">
              <h3 class="truncate text-sm font-bold text-plum group-hover:text-rose">
                {product.name}
              </h3>
              <p class="mt-0.5 text-xs font-semibold text-plum-muted">
                From {formatPrice(product.price)}
              </p>
            </div>
          </a>
        ))}
      </div>

      <p class="mt-1.5 text-right text-[11px] text-plum-muted">
        {isPaused ? 'Auto-scroll paused' : 'Auto-scrolling • hover or drag to pause'}
      </p>
    </section>
  );
}
