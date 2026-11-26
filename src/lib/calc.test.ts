import { test } from "node:test";
import assert from "node:assert/strict";
import { calculate, DEFAULT_INPUT, type CalcInput } from "./calc.ts";

const close = (a: number | null, b: number, eps = 1e-9) => {
  assert.ok(a !== null, "tikėtasi skaičiaus, gauta null");
  assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);
};

test("CPC modelis: 1000 € / 0,5 € = 2000 paspaudimų", () => {
  const r = calculate(DEFAULT_INPUT);
  close(r.clicks, 2000);
  close(r.impressions, 2000 / 0.015);
  close(r.conversions, 50);
  close(r.revenue, 3000);
  close(r.cpa, 20);
  close(r.roas, 3);
  close(r.profit, 3000 * 0.4 - 1000); // 200
  close(r.breakEvenRoas, 2.5);
  close(r.effectiveCpc, 0.5);
});

test("CPM modelis: 600 € / 6 € CPM = 100 000 parodymų", () => {
  const r = calculate({ ...DEFAULT_INPUT, pricingModel: "cpm", budget: 600, cpm: 6, ctr: 1 });
  close(r.impressions, 100_000);
  close(r.clicks, 1000);
  close(r.effectiveCpc, 0.6);
  close(r.conversions, 25);
});

test("be maržos pelnas ir lūžio ROAS yra null", () => {
  const r = calculate({ ...DEFAULT_INPUT, margin: 0 });
  assert.equal(r.profit, null);
  assert.equal(r.breakEvenRoas, null);
});

test("nulinis biudžetas ir neteisingos reikšmės nelūžta", () => {
  const bad: CalcInput = { ...DEFAULT_INPUT, budget: 0, cpc: Number.NaN, ctr: -5 };
  const r = calculate(bad);
  assert.equal(r.clicks, 0);
  assert.equal(r.cpa, null);
  assert.equal(r.roas, null);
  assert.equal(r.effectiveCpc, null);
});

test("milžiniškos reikšmės neduoda ∞ ar NaN", () => {
  for (const cvr of [0, 2]) {
    const r = calculate({ ...DEFAULT_INPUT, budget: 1e308, cpc: 0.001, cvr });
    for (const v of Object.values(r)) {
      if (v !== null) assert.ok(Number.isFinite(v), `gauta ${v}`);
    }
  }
});

test("procentai virš 100 apribojami iki 100", () => {
  const r = calculate({ ...DEFAULT_INPUT, cvr: 250 });
  close(r.conversions, r.clicks);
});
