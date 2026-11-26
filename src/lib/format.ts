const eur = new Intl.NumberFormat("lt-LT", { style: "currency", currency: "EUR", maximumFractionDigits: 2 });
const eur0 = new Intl.NumberFormat("lt-LT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const int = new Intl.NumberFormat("lt-LT", { maximumFractionDigits: 0 });
const dec = new Intl.NumberFormat("lt-LT", { maximumFractionDigits: 2 });

const bad = (n: number | null): n is null => n === null || !Number.isFinite(n);

export const fmtEur = (n: number | null) => (bad(n) ? "–" : Math.abs(n) >= 100 ? eur0.format(n) : eur.format(n));
export const fmtInt = (n: number | null) => (bad(n) ? "–" : int.format(n));
export const fmtDec = (n: number | null) => (bad(n) ? "–" : dec.format(n));
export const fmtRoas = (n: number | null) => (bad(n) ? "–" : `${dec.format(n)}×`);

/** Priima ir „1,5“, ir „1.5“, ir „1 000“. */
export function parseNum(s: string): number {
  const n = Number(s.replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}
