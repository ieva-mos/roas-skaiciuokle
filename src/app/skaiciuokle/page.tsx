import type { Metadata } from "next";
import { Calculator } from "@/components/Calculator";

export const metadata: Metadata = {
  title: "Skaičiuoklė",
  description: "Įveskite biudžetą, kainą už paspaudimą ir konversijos rodiklį – gausite ROAS, CPA ir pelną.",
};

export default function CalculatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
      <h1 className="display text-4xl sm:text-5xl font-semibold">Reklamos biudžeto skaičiuoklė</h1>
      <p className="mt-3 text-lg text-muted max-w-2xl">
        Pakeiskite bet kurį skaičių – rezultatas persiskaičiuoja iškart.
      </p>
      <div className="mt-10">
        <Calculator />
      </div>
    </div>
  );
}
