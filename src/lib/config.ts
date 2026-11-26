// Visos išorinės paslaugos įsijungia tik tada, kai nustatyti jų env kintamieji.
// Be raktų programa veikia: skaičiuoklė dirba, analitika neįkeliama, mokėjimai rodo pranešimą.

function match(value: string | undefined, pattern: RegExp): string | null {
  const v = value?.trim();
  return v && pattern.test(v) ? v : null;
}

/** Viešai matomi ID (patenka į naršyklę). Validuojami, nes įterpiami į <script>. */
export const analyticsConfig = {
  gtmId: match(process.env.NEXT_PUBLIC_GTM_ID, /^GTM-[A-Z0-9]+$/),
  ga4Id: match(process.env.NEXT_PUBLIC_GA4_ID, /^G-[A-Z0-9]+$/),
  metaPixelId: match(process.env.NEXT_PUBLIC_META_PIXEL_ID, /^\d{6,20}$/),
};

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000").replace(/\/$/, "");

/** Tik serveryje. */
export function stripeConfig() {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  const priceId = process.env.STRIPE_PRICE_ID?.trim();
  return secretKey && priceId ? { secretKey, priceId } : null;
}

export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || null,
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || null,
};
export const supabaseEnabled = Boolean(supabaseConfig.url && supabaseConfig.anonKey);
