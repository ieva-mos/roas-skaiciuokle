"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";

export function CheckoutButton({ price }: { price: number }) {
  const [state, setState] = useState<"idle" | "loading">("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function start() {
    setState("loading");
    setMessage(null);
    track("begin_checkout", { value: price, currency: "EUR", plan: "pro" });

    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = (await res.json()) as { url?: string; error?: string };
      if (data.url) {
        window.location.assign(data.url);
        return;
      }
      setMessage(data.error ?? "Nepavyko pradėti apmokėjimo.");
    } catch {
      setMessage("Nėra ryšio. Patikrinkite internetą ir bandykite dar kartą.");
    }
    setState("idle");
  }

  return (
    <div>
      <button
        type="button"
        onClick={start}
        disabled={state === "loading"}
        className="press w-full rounded-full bg-accent text-accent-fg font-medium px-5 py-3 min-h-11 disabled:opacity-60"
      >
        {state === "loading" ? "Jungiama prie Stripe…" : "Pradėti Pro"}
      </button>
      {message && (
        <p role="status" className="mt-3 text-sm text-muted">
          {message}
        </p>
      )}
    </div>
  );
}
