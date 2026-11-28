import { useEffect, useState } from 'preact/hooks';
import { X, ExternalLink, Copy, Check, MessageCircle } from 'lucide-preact';
import {
  closeWhatsAppCheckout,
  getUiState,
  subscribeUi,
  type WhatsAppCheckoutContext,
} from '../lib/cart';
import {
  buildWhatsAppUrl,
  formatBuyNowMessage,
  formatCartCheckoutMessage,
} from '../lib/whatsapp';
import { trackEvent } from '../lib/analytics';

export default function WhatsAppTransitionModal() {
  const [context, setContext] = useState<WhatsAppCheckoutContext | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setContext(getUiState().whatsappModalContext);
    return subscribeUi(() => {
      setContext(getUiState().whatsappModalContext);
      setCopied(false);
    });
  }, []);

  useEffect(() => {
    if (!context) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWhatsAppCheckout();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [context]);

  if (!context) return null;

  const message =
    context.mode === 'buy_now' && context.items[0]
      ? formatBuyNowMessage({
          name: context.items[0].name,
          quantity: context.items[0].quantity,
          unitPrice: context.items[0].currentPrice,
          variant: context.items[0].variant,
        })
      : formatCartCheckoutMessage(
          context.items.map((item) => ({
            name: item.name,
            quantity: item.quantity,
            unitPrice: item.currentPrice,
            variant: item.variant,
          })),
          context.estimatedTotal
        );

  const whatsappUrl = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleOpenWhatsApp = () => {
    trackEvent(
      context.mode === 'buy_now' ? 'whatsapp_buy_now' : 'whatsapp_checkout',
      {
        itemCount: context.items.length,
        estimatedTotal: context.estimatedTotal,
      }
    );
  };

  return (
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-plum/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Checkout Transition"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeWhatsAppCheckout();
      }}
    >
      <div class="relative w-full max-w-md overflow-hidden rounded-3xl bg-cream p-6 shadow-2xl ring-1 ring-dusty-pink/30">
        <button
          type="button"
          onClick={closeWhatsAppCheckout}
          aria-label="Close modal"
          class="absolute right-4 top-4 rounded-full p-2 text-plum-muted transition hover:bg-lavender/60 hover:text-plum"
        >
          <X class="h-5 w-5" />
        </button>

        <div class="flex flex-col items-center text-center">
          <div class="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp/15 text-whatsapp">
            <MessageCircle class="h-7 w-7" />
          </div>
          <h3 class="font-display text-3xl font-bold text-plum">
            Almost there!
          </h3>
          <p class="mt-1 text-sm text-plum-muted">
            Tap below to send your order inquiry to Hani on WhatsApp. Your order is only confirmed once you both agree on customization &amp; delivery details.
          </p>
        </div>

        {/* Message Preview */}
        <div class="mt-4 max-h-48 overflow-y-auto rounded-2xl border border-dusty-pink/30 bg-white p-3.5 text-left text-xs leading-relaxed text-plum shadow-inner">
          <pre class="whitespace-pre-wrap font-sans">{message}</pre>
        </div>

        <div class="mt-5 flex flex-col gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleOpenWhatsApp}
            class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-whatsapp-dark"
          >
            Open WhatsApp <ExternalLink class="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={handleCopy}
            class="inline-flex w-full items-center justify-center gap-2 rounded-full border border-dusty-pink/40 bg-white px-5 py-2.5 text-xs font-semibold text-plum transition hover:bg-lavender/40"
          >
            {copied ? (
              <>
                <Check class="h-3.5 w-3.5 text-whatsapp" />
                Copied message!
              </>
            ) : (
              <>
                <Copy class="h-3.5 w-3.5" />
                Copy Message (if WhatsApp doesn&apos;t open)
              </>
            )}
          </button>
        </div>

        {context.mode === 'cart' && (
          <p class="mt-3 text-center text-[11px] text-plum-muted">
            Your cart stays saved here in case you want to tweak anything.
          </p>
        )}
      </div>
    </div>
  );
}
