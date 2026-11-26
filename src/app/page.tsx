import Link from "next/link";
import { calculate, DEFAULT_INPUT } from "@/lib/calc";
import { fmtEur, fmtRoas } from "@/lib/format";

const example = calculate(DEFAULT_INPUT);

const STEPS = [
  {
    title: "Įveskite biudžetą ir kainas",
    text: "Biudžetas, CPC arba CPM, paspaudimų ir konversijos rodikliai – tai, ką jau matote reklamos paskyroje.",
  },
  {
    title: "Pamatykite rezultatą iškart",
    text: "Konversijos, pajamos, kaina už konversiją ir ROAS persiskaičiuoja, vos pakeitus skaičių.",
  },
  {
    title: "Žinokite lūžio tašką",
    text: "Nurodykite maržą ir sužinosite, nuo kokio ROAS reklama pradeda uždirbti, o ne tik suka apyvartą.",
  },
];

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-5 pt-20 pb-16 sm:pt-28">
        <p className="text-sm font-medium text-accent">Reklamos specialistams ir verslo savininkams</p>
        <h1 className="display mt-3 text-5xl sm:text-7xl font-semibold max-w-3xl">
          Sužinokite, ar reklama atsipirks, dar prieš ją paleisdami.
        </h1>
        <p className="mt-6 text-xl text-muted max-w-2xl">
          Įveskite biudžetą ir kelis rodiklius – skaičiuoklė parodys konversijas, CPA, ROAS ir pelną.
        </p>
        <Link
          href="/skaiciuokle"
          className="press mt-10 inline-flex rounded-full bg-accent text-accent-fg px-6 py-3 min-h-11 text-lg font-medium"
        >
          Skaičiuoti nemokamai
        </Link>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-5xl px-5 py-12 grid gap-8 sm:grid-cols-3">
          <Stat label="Biudžetas" value={fmtEur(DEFAULT_INPUT.budget)} />
          <Stat label="Pajamos" value={fmtEur(example.revenue)} />
          <Stat label="ROAS" value={fmtRoas(example.roas)} />
          <p className="sm:col-span-3 text-sm text-muted">
            Pavyzdys: CPC 0,50 €, konversijos rodiklis 2,5 %, vidutinis užsakymas 60 €.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20">
        <h2 className="display text-3xl sm:text-4xl font-semibold">Kaip tai veikia</h2>
        <ol className="mt-10 grid gap-10 sm:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="num text-sm text-muted">{i + 1}</span>
              <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sm text-muted">{label}</p>
      <p className="display num text-4xl font-semibold mt-1">{value}</p>
    </div>
  );
}
