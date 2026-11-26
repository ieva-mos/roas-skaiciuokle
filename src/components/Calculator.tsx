"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { calculate, DEFAULT_INPUT, type PricingModel } from "@/lib/calc";
import { fmtDec, fmtEur, fmtInt, fmtRoas, parseNum } from "@/lib/format";
import { track } from "@/lib/analytics";

type Field = "budget" | "cpc" | "cpm" | "ctr" | "cvr" | "aov" | "margin";
type Values = Record<Field, string>;

const toStr = (n: number) => String(n).replace(".", ",");

const INITIAL: Values = {
  budget: toStr(DEFAULT_INPUT.budget),
  cpc: toStr(DEFAULT_INPUT.cpc),
  cpm: toStr(DEFAULT_INPUT.cpm),
  ctr: toStr(DEFAULT_INPUT.ctr),
  cvr: toStr(DEFAULT_INPUT.cvr),
  aov: toStr(DEFAULT_INPUT.aov),
  margin: toStr(DEFAULT_INPUT.margin),
};

const FIELDS: { key: Field; label: string; hint: string; unit: string; only?: PricingModel }[] = [
  { key: "budget", label: "Biudžetas", hint: "Kiek išleisite reklamai", unit: "€" },
  { key: "cpc", label: "Kaina už paspaudimą", hint: "CPC", unit: "€", only: "cpc" },
  { key: "cpm", label: "Kaina už 1000 parodymų", hint: "CPM", unit: "€", only: "cpm" },
  { key: "ctr", label: "Paspaudimų rodiklis", hint: "CTR", unit: "%" },
  { key: "cvr", label: "Konversijos rodiklis", hint: "Kiek paspaudusiųjų perka", unit: "%" },
  { key: "aov", label: "Vidutinė užsakymo vertė", hint: "AOV", unit: "€" },
  { key: "margin", label: "Bendroji marža", hint: "Neprivaloma, pelnui skaičiuoti", unit: "%" },
];

export function Calculator() {
  const [model, setModel] = useState<PricingModel>("cpc");
  const [values, setValues] = useState<Values>(INITIAL);
  const tracked = useRef(false);

  const result = useMemo(
    () =>
      calculate({
        pricingModel: model,
        budget: parseNum(values.budget),
        cpc: parseNum(values.cpc),
        cpm: parseNum(values.cpm),
        ctr: parseNum(values.ctr),
        cvr: parseNum(values.cvr),
        aov: parseNum(values.aov),
        margin: parseNum(values.margin),
      }),
    [model, values],
  );

  // Vienas „calculator_used“ įvykis per apsilankymą, kai vartotojas pirmą kartą pakeičia reikšmę.
  const changed = values !== INITIAL || model !== "cpc";
  useEffect(() => {
    if (changed && !tracked.current) {
      tracked.current = true;
      track("calculator_used", { pricing_model: model });
    }
  }, [changed, model]);

  const set = (key: Field) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const hasMargin = result.breakEvenRoas !== null;
  const profitable = result.profit !== null && result.profit >= 0;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
      {/* Įvestys */}
      <section aria-labelledby="inputs-title">
        <h2 id="inputs-title" className="sr-only">Duomenys</h2>

        <fieldset className="grid grid-cols-2 w-full sm:inline-grid sm:w-auto rounded-full bg-surface p-1 mb-6">
          <legend className="sr-only">Kainodaros modelis</legend>
          {(["cpc", "cpm"] as const).map((m) => (
            <label
              key={m}
              className={`press cursor-pointer rounded-full px-4 py-2 text-sm min-h-11 flex items-center justify-center has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
                model === m ? "bg-bg shadow-sm font-medium text-fg" : "text-muted hover:text-fg"
              }`}
            >
              <input
                type="radio"
                name="pricing-model"
                value={m}
                checked={model === m}
                onChange={() => setModel(m)}
                className="sr-only"
              />
              {m === "cpc" ? "Už paspaudimą" : "Už parodymus"}
            </label>
          ))}
        </fieldset>

        <div className="divide-y divide-line border-y border-line">
          {FIELDS.filter((f) => !f.only || f.only === model).map((f) => (
            <label key={f.key} className="flex items-center justify-between gap-4 py-3 min-h-14">
              <span>
                <span className="block">{f.label}</span>
                <span id={`${f.key}-hint`} className="block text-sm text-muted">{f.hint}</span>
              </span>
              <span className="flex items-center gap-2 shrink-0">
                <input
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={values[f.key]}
                  onChange={set(f.key)}
                  aria-describedby={`${f.key}-hint`}
                  className="num w-28 rounded-lg bg-surface px-3 py-2 text-right outline-none focus:ring-2 focus:ring-accent"
                />
                <span className="w-4 text-muted">{f.unit}</span>
              </span>
            </label>
          ))}
        </div>
      </section>

      {/* Rezultatai */}
      <section aria-labelledby="results-title">
        <h2 id="results-title" className="text-sm text-muted">Grąža iš reklamos (ROAS)</h2>
        <div aria-live="polite" aria-atomic="true">
          <p className="display num text-6xl font-semibold mt-1">{fmtRoas(result.roas)}</p>
          {hasMargin && (
            <p className={`mt-2 ${profitable ? "text-good" : "text-bad"}`}>
              {profitable ? "Reklama atsiperka." : "Reklama nuostolinga."}{" "}
              <span className="text-muted">
                Lūžio taškas: <span className="num">{fmtRoas(result.breakEvenRoas)}</span>
              </span>
            </p>
          )}
        </div>

        <dl className="mt-8 divide-y divide-line border-y border-line">
          <Row label="Pajamos" value={fmtEur(result.revenue)} strong />
          {hasMargin && <Row label="Pelnas po reklamos" value={fmtEur(result.profit)} strong />}
          <Row label="Kaina už konversiją (CPA)" value={fmtEur(result.cpa)} />
          <Row label="Konversijos" value={fmtDec(result.conversions)} />
          <Row label="Paspaudimai" value={fmtInt(result.clicks)} />
          <Row label="Parodymai" value={fmtInt(result.impressions)} />
          <Row label="Efektyvi kaina už paspaudimą" value={fmtEur(result.effectiveCpc)} />
        </dl>
      </section>
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3">
      <dt className={strong ? "" : "text-muted"}>{label}</dt>
      <dd className={`num text-right ${strong ? "text-lg font-semibold" : ""}`}>{value}</dd>
    </div>
  );
}
