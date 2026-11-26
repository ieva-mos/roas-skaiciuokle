import Stripe from "stripe";
import { siteUrl, stripeConfig } from "@/lib/config";

/**
 * Sukuria Stripe Checkout sesiją „Pro“ prenumeratai ir grąžina nuorodą į apmokėjimo puslapį.
 * Kol STRIPE_SECRET_KEY ir STRIPE_PRICE_ID nenustatyti, grąžina 503 – UI parodo pranešimą.
 */
export async function POST(request: Request) {
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.trim() ? siteUrl : new URL(request.url).origin;

  const config = stripeConfig();
  if (!config) {
    return Response.json(
      { error: "Mokėjimai dar neįjungti. Pro planas bus prieinamas netrukus." },
      { status: 503 },
    );
  }

  try {
    const stripe = new Stripe(config.secretKey);
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: config.priceId, quantity: 1 }],
      subscription_data: { trial_period_days: 14 },
      success_url: `${origin}/sekme?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/kainos`,
      allow_promotion_codes: true,
      locale: "lt",
    });

    if (!session.url) throw new Error("Stripe negrąžino nuorodos");
    return Response.json({ url: session.url });
  } catch (err) {
    console.error("[checkout]", err);
    return Response.json({ error: "Nepavyko pradėti apmokėjimo. Bandykite dar kartą." }, { status: 500 });
  }
}
