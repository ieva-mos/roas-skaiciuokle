# ROAS skaičiuoklė

[![CI](https://github.com/ieva-mos/roas-skaiciuokle/actions/workflows/ci.yml/badge.svg)](https://github.com/ieva-mos/roas-skaiciuokle/actions/workflows/ci.yml)

**Gyva versija:** https://roas-skaiciuokle.vercel.app

Mažas SaaS reklamos specialistams: įvedi biudžetą, CPC/CPM, CTR, konversijos rodiklį ir užsakymo vertę – gauni konversijas, CPA, ROAS, pelną ir lūžio tašką.

**Technologijos:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Stripe · Supabase · GA4 / GTM / Meta Pixel · Vercel
**Sukurta su:** Claude Code

## Paleidimas lokaliai

```bash
npm install
cp .env.example .env.local   # neprivaloma – be raktų viskas veikia, tik be mokėjimų ir analitikos
npm run dev                  # http://localhost:3000
```

| Komanda | Ką daro |
|---|---|
| `npm run dev` | Kūrimo serveris |
| `npm test` | Skaičiavimų testai (`node --test`) |
| `npm run lint` | ESLint |
| `npm run build` | Produkcinė versija |

## Struktūra

```
src/lib/calc.ts            skaičiavimo logika (gryna funkcija, padengta testais)
src/lib/config.ts          env kintamieji → kas įjungta
src/lib/analytics.ts       track(): vienas įvykis → GTM dataLayer, GA4, Meta Pixel
src/components/Analytics   GTM / GA4 / Pixel skriptai (tik jei nurodytas ID)
src/app/api/checkout       Stripe Checkout sesija (Pro prenumerata, 14 d. bandomasis)
supabase/schema.sql        profiliai, scenarijai, RLS taisyklės
```

## Įvykiai

| Įvykis | Kada | Meta Pixel |
|---|---|---|
| `calculator_used` | pirmas reikšmės pakeitimas | custom |
| `begin_checkout` | paspaustas „Pradėti Pro“ | `InitiateCheckout` |

## Kaip sukurta su AI (Claude Code)

1. **Planas.** Reikalavimai ir užduočių skaidymas su priėmimo kriterijais – [PLAN.md](PLAN.md); eiga ir įrodymai – [BUILD-STATE.md](BUILD-STATE.md).
2. **Dokumentacija pagal versiją.** Next.js 16 turi esminių pakeitimų, todėl API tikrinta pagal įdiegtą dokumentaciją (`node_modules/next/dist/docs`), ne pagal modelio atmintį ([AGENTS.md](AGENTS.md)).
3. **Įgyvendinimas** – Claude Code, su dizaino taisyklėmis (skills) tipografijai, spalvoms ir prieinamumui.
4. **Testavimas** – skaičiavimų testai (`node --test`) ir naršyklės patikra per Playwright MCP: desktop ir 390 px mobile.
5. **Nepriklausoma peržiūra.** Atskiras AI agentas peržiūrėjo kodą pagal kriterijus ir rado 4 problemas (∞/NaN prie didžiulių reikšmių, radio grupė be klaviatūros, per mažos lietimo zonos, Pro funkcijos, kurių dar nėra). Visos ištaisytos ir patikrintos.
6. **Paleidimas** – GitHub → Vercel (automatinis deploy po kiekvieno `push`), GitHub Actions tikrina testus, lint ir build.

## Paleidimas internete (Vercel)

1. Įkelti kodą į GitHub.
2. Vercel → *Add New Project* → pasirinkti repozitoriją.
3. *Settings → Environment Variables* – suvesti reikšmes iš `.env.example`.
4. *Settings → Domains* – pridėti domeną, DNS pas registratorių: `A @ 76.76.21.21`, `CNAME www cname.vercel-dns.com`. SSL Vercel išduoda automatiškai.
