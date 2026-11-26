export type PricingModel = "cpc" | "cpm";

export interface CalcInput {
  /** Reklamos biudžetas, € */
  budget: number;
  pricingModel: PricingModel;
  /** Kaina už paspaudimą, € (naudojama, kai pricingModel = "cpc") */
  cpc: number;
  /** Kaina už 1000 parodymų, € (naudojama, kai pricingModel = "cpm") */
  cpm: number;
  /** Paspaudimų rodiklis, % */
  ctr: number;
  /** Konversijos rodiklis, % (konversijos / paspaudimai) */
  cvr: number;
  /** Vidutinė užsakymo vertė, € */
  aov: number;
  /** Bendroji marža, % (0 = nenurodyta) */
  margin: number;
}

export interface CalcResult {
  impressions: number | null;
  clicks: number;
  conversions: number;
  revenue: number;
  /** Efektyvi kaina už paspaudimą, € */
  effectiveCpc: number | null;
  /** Kaina už konversiją, € */
  cpa: number | null;
  /** Pajamos / išlaidos (pvz. 3.2 = 320 %) */
  roas: number | null;
  /** Pelnas po reklamos išlaidų, € (tik jei nurodyta marža) */
  profit: number | null;
  /** Minimalus ROAS, kad reklama atsipirktų (tik jei nurodyta marža) */
  breakEvenRoas: number | null;
}

/** Didžiausia priimama reikšmė – kad skaičiavimai neperpildytų iki ∞ / NaN. */
export const MAX_VALUE = 1e9;

/** Neigiamas, NaN ar begalinis skaičius laikomas nuliu; per didelis apribojamas. */
function clean(n: number): number {
  return Number.isFinite(n) && n > 0 ? Math.min(n, MAX_VALUE) : 0;
}

function pct(n: number): number {
  return Math.min(clean(n), 100) / 100;
}

export function calculate(raw: CalcInput): CalcResult {
  const budget = clean(raw.budget);
  const ctr = pct(raw.ctr);
  const cvr = pct(raw.cvr);
  const aov = clean(raw.aov);
  const margin = pct(raw.margin);

  let impressions: number | null;
  let clicks: number;

  if (raw.pricingModel === "cpm") {
    const cpm = clean(raw.cpm);
    impressions = cpm > 0 ? (budget / cpm) * 1000 : 0;
    clicks = impressions * ctr;
  } else {
    const cpc = clean(raw.cpc);
    clicks = cpc > 0 ? budget / cpc : 0;
    impressions = ctr > 0 ? clicks / ctr : null;
  }

  const conversions = clicks * cvr;
  const revenue = conversions * aov;

  return {
    impressions,
    clicks,
    conversions,
    revenue,
    effectiveCpc: clicks > 0 ? budget / clicks : null,
    cpa: conversions > 0 ? budget / conversions : null,
    roas: budget > 0 ? revenue / budget : null,
    profit: margin > 0 ? revenue * margin - budget : null,
    breakEvenRoas: margin > 0 ? 1 / margin : null,
  };
}

export const DEFAULT_INPUT: CalcInput = {
  budget: 1000,
  pricingModel: "cpc",
  cpc: 0.5,
  cpm: 6,
  ctr: 1.5,
  cvr: 2.5,
  aov: 60,
  margin: 40,
};
