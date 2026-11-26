import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutButton } from "@/components/CheckoutButton";

export const metadata: Metadata = {
  title: "Kainos",
  description: "Skaičiuoklė nemokama. Pro planas su scenarijų išsaugojimu ir ataskaitomis klientams – netrukus.",
};

const PRO_PRICE = 9;

const FREE = ["Biudžeto, CPA ir ROAS skaičiuoklė", "CPC ir CPM modeliai", "Pelno ir lūžio taško skaičiavimas"];
const PRO = ["Viskas, kas nemokamame plane"];
const PRO_SOON = ["Neribotai išsaugotų scenarijų", "Kelių kampanijų palyginimas greta", "PDF ataskaita klientui"];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
      <h1 className="display text-4xl sm:text-5xl font-semibold">Kainos</h1>
      <p className="mt-3 text-lg text-muted max-w-2xl">
        Skaičiuoklė nemokama visiems. Pro – tiems, kas planuoja kampanijas kas savaitę.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-line">
        <section className="md:pr-12">
          <h2 className="text-xl font-semibold">Nemokamas</h2>
          <p className="display num text-5xl font-semibold mt-4">0 €</p>
          <p className="text-muted mt-1">visam laikui</p>
          <Link
            href="/skaiciuokle"
            className="press mt-8 inline-flex w-full justify-center rounded-full bg-surface px-5 py-3 min-h-11 font-medium"
          >
            Atidaryti skaičiuoklę
          </Link>
          <Features items={FREE} />
        </section>

        <section className="md:pl-12">
          <h2 className="text-xl font-semibold">
            Pro <span className="text-sm font-normal text-accent align-middle ml-1">14 dienų nemokamai</span>
          </h2>
          <p className="display num text-5xl font-semibold mt-4">{PRO_PRICE} €</p>
          <p className="text-muted mt-1">per mėnesį, pirmas mokėjimas po 14 dienų</p>
          <div className="mt-8">
            <CheckoutButton price={PRO_PRICE} />
          </div>
          <Features items={PRO} />
          <h3 className="mt-6 text-sm font-medium text-muted">Netrukus</h3>
          <ul className="mt-2 divide-y divide-line border-t border-line text-muted">
            {PRO_SOON.map((item) => (
              <li key={item} className="py-3">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function Features({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 divide-y divide-line border-t border-line">
      {items.map((item) => (
        <li key={item} className="py-3">
          {item}
        </li>
      ))}
    </ul>
  );
}
