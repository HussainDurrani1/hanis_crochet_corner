import { useEffect, useRef, useState } from 'preact/hooks';
import { Play, Volume2, VolumeX, X, ExternalLink, Sparkles } from 'lucide-preact';
import type { ReelItem } from '../data/reels';
import { SITE_CONFIG } from '../config/site';

interface ReelShowcaseProps {
  reels: ReelItem[];
}

export default function ReelShowcase({ reels }: ReelShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const [inView, setInView] = useState(false);
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);
  const [modalMuted, setModalMuted] = useState(false);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const visible = Boolean(entry?.isIntersecting);
        setInView(visible);

        videoRefs.current.forEach((video) => {
          if (!video) return;
          if (visible) {
            video.muted = true;
            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise.catch(() => {
                // Autoplay may be restricted by browser battery-saver mode
              });
            }
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!activeReel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveReel(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeReel]);

  return (
    <section
      ref={sectionRef}
      id="in-action"
      aria-label="Our Crochet in Action"
      class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div class="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span class="inline-flex items-center gap-1.5 rounded-full bg-lavender/70 px-3 py-1 text-xs font-semibold text-plum">
            <Sparkles class="h-3.5 w-3.5 text-rose" />
            Real Pop-ups, Packaging &amp; Orders
          </span>
          <h2 class="mt-2 font-display text-3xl font-bold text-plum sm:text-4xl">
            Our Crochet in Action ✨
          </h2>
          <p class="mt-0.5 text-sm text-plum-muted">
            Videos auto-play seamlessly when in view — tap any reel to expand full size.
          </p>
        </div>

        <a
          href={SITE_CONFIG.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 rounded-full border border-dusty-pink/40 bg-white px-4 py-2 text-xs font-semibold text-plum transition hover:bg-lavender/50"
        >
          View on Instagram <ExternalLink class="h-3.5 w-3.5" />
        </a>
      </div>

      <div class="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-5">
        {reels.map((reel, idx) => (
          <div
            key={reel.id}
            class="group relative aspect-[9/16] overflow-hidden rounded-3xl border border-dusty-pink/25 bg-cream shadow-sm transition hover:-translate-y-0.5 hover:shadow-card"
          >
            {/* Poster image is always displayed so there is never a blank grey placeholder */}
            <img
              src={reel.poster}
              alt={reel.title}
              loading="lazy"
              class="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />

            {/* Video element plays inline when in view */}
            <video
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              src={reel.videoSrc}
              poster={reel.poster}
              muted
              playsInline
              loop
              preload="metadata"
              class={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                inView ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Overlay gradient & click button */}
            <button
              type="button"
              onClick={() => {
                setModalMuted(false);
                setActiveReel(reel);
              }}
              aria-label={`Open full size video: ${reel.title}`}
              class="absolute inset-0 flex flex-col justify-between p-3 text-left focus:outline-none"
            >
              <div class="flex items-center justify-between">
                <span class="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-plum shadow-sm">
                  {reel.tag}
                </span>

                <span class="flex h-8 w-8 items-center justify-center rounded-full bg-plum/50 text-white backdrop-blur-sm transition group-hover:bg-rose">
                  <Play class="h-3.5 w-3.5 fill-current" />
                </span>
              </div>

              <div class="rounded-2xl bg-gradient-to-t from-plum/85 via-plum/50 to-transparent p-2 text-white">
                <p class="text-xs font-bold leading-snug sm:text-sm">
                  {reel.title}
                </p>
                <p class="mt-0.5 line-clamp-2 text-[11px] text-white/90">
                  {reel.caption}
                </p>
              </div>
            </button>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeReel && (
        <div
          class="fixed inset-0 z-50 flex items-center justify-center bg-plum/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveReel(null);
          }}
        >
          <div class="relative w-full max-w-sm overflow-hidden rounded-3xl bg-plum shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close video"
              class="absolute right-3 top-3 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70"
            >
              <X class="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setModalMuted((m) => !m)}
              aria-label={modalMuted ? 'Unmute video' : 'Mute video'}
              class="absolute left-3 top-3 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70"
            >
              {modalMuted ? (
                <VolumeX class="h-5 w-5" />
              ) : (
                <Volume2 class="h-5 w-5" />
              )}
            </button>

            <div class="aspect-[9/16] w-full bg-black">
              <video
                src={activeReel.videoSrc}
                poster={activeReel.poster}
                autoPlay
                loop
                playsInline
                muted={modalMuted}
                controls
                class="h-full w-full object-cover"
              />
            </div>

            <div class="flex items-center justify-between gap-3 bg-cream p-4">
              <div class="min-w-0">
                <p class="truncate text-sm font-bold text-plum">
                  {activeReel.title}
                </p>
                <p class="truncate text-xs text-plum-muted">
                  @{SITE_CONFIG.brandHandle}
                </p>
              </div>
              <a
                href={activeReel.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="shrink-0 rounded-full bg-rose px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-dark"
              >
                Open IG
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
