import { useEffect, useRef, useState } from 'preact/hooks';
import { ChevronLeft, ChevronRight, MessageSquareHeart, Star } from 'lucide-preact';
import type { ReviewItem } from '../data/reviews';
import { SITE_CONFIG } from '../config/site';

interface ReviewsCarouselProps {
  reviews: ReviewItem[];
}

export default function ReviewsCarousel({ reviews }: ReviewsCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const movedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const pauseTimeoutRef = useRef<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate list once for seamless infinite horizontal auto-scroll
  const loopItems = [...reviews, ...reviews];

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || reviews.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 30;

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
  }, [reviews.length]);

  const setPaused = (val: boolean) => {
    pausedRef.current = val;
    setIsPaused(val);
  };

  const scrollByAmount = (delta: number) => {
    const el = scrollerRef.current;
    if (!el) return;

    setPaused(true);
    if (pauseTimeoutRef.current) {
      window.clearTimeout(pauseTimeoutRef.current);
    }
    pauseTimeoutRef.current = window.setTimeout(() => {
      setPaused(false);
    }, 3000);

    const halfWidth = el.scrollWidth / 2;
    let target = el.scrollLeft + delta;
    if (halfWidth > 0) {
      if (target < 0) {
        el.scrollLeft += halfWidth;
        target += halfWidth;
      } else if (target >= halfWidth * 1.5) {
        el.scrollLeft -= halfWidth;
        target -= halfWidth;
      }
    }

    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const handlePointerDown = (e: PointerEvent) => {
    const el = scrollerRef.current;
    if (!el) return;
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
      // ignore
    }
  };

  return (
    <section
      id="reviews"
      aria-label="Customer Reviews"
      class="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-rose/10 text-rose">
            <MessageSquareHeart class="h-4 w-4" />
          </span>
          <div>
            <h2 class="font-display text-3xl font-bold leading-none text-plum sm:text-4xl">
              Reviews from Instagram ♡
            </h2>
            <p class="mt-0.5 text-xs text-plum-muted sm:text-sm">
              Real comments &amp; story feedback from our lovely customers
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="hidden text-xs font-bold text-rose hover:underline sm:inline-block sm:text-sm mr-2"
          >
            See highlights →
          </a>
          <button
            type="button"
            onClick={() => scrollByAmount(-280)}
            aria-label="Scroll reviews left"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-dusty-pink/35 bg-white text-plum shadow-sm transition hover:bg-lavender/50"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(280)}
            aria-label="Scroll reviews right"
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
        onTouchEnd={() => setTimeout(() => setPaused(false), 2000)}
        onFocusIn={() => setPaused(true)}
        onFocusOut={() => setPaused(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        class="no-scrollbar flex cursor-grab select-none gap-4 overflow-x-auto pb-2 active:cursor-grabbing"
      >
        {loopItems.map((rev, index) => (
          <div
            key={`${rev.id}-${index}`}
            class="flex w-72 shrink-0 flex-col justify-between rounded-3xl border border-dusty-pink/25 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-card sm:w-80"
          >
            <div>
              <div class="flex items-center justify-between">
                <span class="inline-block rounded-full bg-lavender/60 px-2.5 py-0.5 text-[10px] font-semibold text-plum">
                  {rev.sourceLabel}
                </span>
                <div class="flex gap-0.5 text-rose">
                  <Star class="h-3 w-3 fill-current" />
                  <Star class="h-3 w-3 fill-current" />
                  <Star class="h-3 w-3 fill-current" />
                  <Star class="h-3 w-3 fill-current" />
                  <Star class="h-3 w-3 fill-current" />
                </div>
              </div>
              <p class="mt-3 text-xs leading-relaxed text-plum sm:text-sm">
                &ldquo;{rev.quote}&rdquo;
              </p>
            </div>
            <div class="mt-4 border-t border-dusty-pink/15 pt-3">
              <p class="text-xs font-bold text-plum">
                {rev.customerName} • {rev.city}
              </p>
              <p class="text-[11px] text-plum-muted">{rev.itemPurchased}</p>
            </div>
          </div>
        ))}
      </div>

      <p class="mt-1.5 text-right text-[11px] text-plum-muted">
        {isPaused ? 'Auto-scroll paused' : 'Auto-scrolling • drag or use arrows'}
      </p>
    </section>
  );
}
