"use client";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

// GA4 įvykis → Meta Pixel standartinis įvykis
const META_EVENTS: Record<string, string> = {
  sign_up: "CompleteRegistration",
  begin_checkout: "InitiateCheckout",
  purchase: "Purchase",
};

/**
 * Siunčia įvykį į visas įjungtas sistemas.
 * GTM gauna jį per dataLayer, GA4 per gtag, Meta per fbq.
 * Jei niekas neįjungta, nieko nedaro.
 */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;

  window.dataLayer?.push({ event, ...params });
  window.gtag?.("event", event, params);

  if (window.fbq) {
    const metaEvent = META_EVENTS[event];
    if (metaEvent) window.fbq("track", metaEvent, params);
    else window.fbq("trackCustom", event, params);
  }

  if (process.env.NODE_ENV === "development") {
    console.info("[analytics]", event, params);
  }
}
