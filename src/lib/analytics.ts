const UTM_STORAGE_KEY = 'hanis_utm_attribution_v1';

export interface UtmAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  landingPath?: string;
  capturedAt: number;
}

export function captureUtmAttribution(): UtmAttribution | null {
  if (typeof window === 'undefined') return null;

  try {
    const params = new URLSearchParams(window.location.search);
    const utm_source = params.get('utm_source') ?? undefined;
    const utm_medium = params.get('utm_medium') ?? undefined;
    const utm_campaign = params.get('utm_campaign') ?? undefined;

    if (utm_source || utm_medium || utm_campaign) {
      const data: UtmAttribution = {
        utm_source,
        utm_medium,
        utm_campaign,
        landingPath: window.location.pathname,
        capturedAt: Date.now(),
      };
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(data));
      return data;
    }

    const existing = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return existing ? (JSON.parse(existing) as UtmAttribution) : null;
  } catch {
    return null;
  }
}

export type AnalyticsEventName =
  | 'view_product'
  | 'add_to_cart'
  | 'whatsapp_buy_now'
  | 'whatsapp_checkout'
  | 'whatsapp_direct_chat';

export function trackEvent(
  _event: AnalyticsEventName,
  _payload?: Record<string, string | number | boolean | undefined>
): void {
  // Phase 2 hook: wire Plausible / PostHog / GA4 here without touching UI components.
}
