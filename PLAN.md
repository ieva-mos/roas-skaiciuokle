# ROAS skaičiuoklė – planas

Portfolio SaaS projektas paraiškai „Web Developer (AI-first)“ (Digital Century).
Tikslas: parodyti visą grandinę – kodas → UX/UI → deploy → domenas/DNS/SSL → mokėjimai → analitika.

## Stack
Next.js 16 (App Router) · TypeScript · Tailwind 4 · Supabase (auth + DB) · Stripe (test) · Vercel · GA4 / GTM / Meta Pixel

## 1 etapas – veikia lokaliai, be paskyrų (dabar)
- T1 `src/lib/calc.ts` – gryna skaičiavimo logika + testai (node --test).
  Įvestys: biudžetas, kainodaros modelis (CPC arba CPM + CTR), konversijos rodiklis, vid. užsakymo vertė (AOV), marža (neprivaloma).
  Išvestys: parodymai, paspaudimai, konversijos, CPA, pajamos, ROAS, pelnas (pagal maržą), lūžio ROAS.
- T2 `src/lib/config.ts` + `src/components/Analytics.tsx` – GTM/GA4/Meta Pixel tik jei nustatyti env ID; `track()` pagalbinė funkcija.
- T3 Puslapiai: `/` (nusileidimo), `/skaiciuokle` (skaičiuoklė, nemokama), `/kainos` (Free vs Pro).
- T4 `/api/checkout` – Stripe Checkout sesija, jei yra `STRIPE_SECRET_KEY`; kitaip 503 ir aiškus pranešimas UI.
- T5 `.env.example`, `supabase/schema.sql`, README (lietuviškai: kaip paleisti, kokie env).
- Priėmimo kriterijai: `npm run build` ir `npm run lint` be klaidų; skaičiavimų testai praeina; puslapiai veikia desktop ir mobile (Playwright screenshot); be raktų niekas nelūžta.

## 2 etapas – kai bus paskyros
- GitHub repo → Vercel deploy → domenas (DNS, SSL, www→apex redirect).
- Supabase: prisijungimas el. paštu (magic link), scenarijų išsaugojimas (Pro).
- Stripe: test produktai, webhook → `profiles.plan = 'pro'`.
- GA4/GTM/Pixel ID, konversijų įvykiai: `calculator_used`, `sign_up`, `begin_checkout`, `purchase`.
