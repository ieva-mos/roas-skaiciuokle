# Build state (koordinatorius rašo tik čia)

Darbo eiga: koordinatorius įgyvendina 1 etapą pats, po to nepriklausoma peržiūra (loop-reviewer, opus) + build/lint/testai + Playwright.

| ID | Užduotis | Būsena | Įrodymai | Fix rounds |
|---|---|---|---|---|
| T0 | Next.js karkasas | DONE | create-next-app 16.4.6 | 0 |
| T1 | calc.ts + testai | DONE | npm test 5/5 | 0 |
| T2 | config + Analytics | DONE | build OK | 0 |
| T3 | Puslapiai / , /skaiciuokle, /kainos, /sekme | DONE | Playwright 1280 + 390 screenshot | 0 |
| T4 | /api/checkout | DONE | 503 be raktų, UI pranešimas matomas | 0 |
| T5 | .env.example, schema.sql, README | DONE | .gitignore !.env.example | 0 |
| R1 | Integruota peržiūra | DONE | loop-reviewer FIX (4 blok.) → pataisyta: ∞/NaN riba + testas (6/6), native radio (ArrowRight → cpm patikrinta), nav min-h-11, Pro „Netrukus“ + /sekme tekstas; build/lint OK, Playwright 390px | 1 |

Neblokuojantys (atidėti į 2 etapą): /api/checkout rate limit, Pro tikrinimas DB (RLS insert), server-only importas.
Git: commit e045a48 (Ieva). Deploy: https://roas-skaiciuokle.vercel.app (Vercel CLI, 2026-11-26) – /, /skaiciuokle, /kainos 200; /api/checkout 503 kaip numatyta.
GitHub: https://github.com/ieva-mos/roas-skaiciuokle (vieša; commit el. paštas – noreply).
Vercel ↔ GitHub prijungta (vercel git connect) – push į main = automatinis deploy.
dd3edb5: icon.svg, opengraph-image (LT raidės patikrintos), sitemap, robots, NEXT_PUBLIC_SITE_URL Vercel'yje; gyvai patikrinta 200 + absoliutūs URL.
Laukia: .github/workflows/ci.yml lokaliai, nepush'intas – gh token be `workflow` scope (`gh auth refresh -s workflow`).

Įrankiai: git, gh, Cursor, Stripe CLI, Vercel CLI – įdiegti (2026-11-26).
Kitas žingsnis: GitHub/Vercel/Stripe/Supabase paskyros (vartotojas), git commit, deploy.
