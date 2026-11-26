import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ačiū",
  robots: { index: false },
};

export default function SuccessPage() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="display text-4xl font-semibold">Ačiū! Prenumerata užregistruota.</h1>
      <p className="mt-4 text-lg text-muted">
        Kvitą atsiųs Stripe. Pro funkcijas įjungsime, kai jos bus paruoštos.
      </p>
      <Link
        href="/skaiciuokle"
        className="press mt-10 inline-flex rounded-full bg-accent text-accent-fg px-6 py-3 min-h-11 font-medium"
      >
        Grįžti į skaičiuoklę
      </Link>
    </div>
  );
}
