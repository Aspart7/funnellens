import { NextResponse } from "next/server";
import {
  buildStripeCheckoutFormBody,
  CheckoutRequestSchema,
} from "@/lib/stripe/checkout";

export async function POST(request: Request) {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  const priceId = process.env.STRIPE_PRO_PRICE_ID?.trim();

  if (!secretKey || !priceId) {
    return NextResponse.json(
      {
        error: "Stripe Test Mode keys are not configured on the server yet.",
        code: "STRIPE_UNCONFIGURED",
      },
      { status: 503 }
    );
  }

  let body: unknown = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const parsed = CheckoutRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid checkout request.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const reqOrigin =
    process.env.NEXT_PUBLIC_APP_URL?.trim() ||
    request.headers.get("origin") ||
    "https://funnellens-pied.vercel.app";

  const form = buildStripeCheckoutFormBody({
    priceId,
    origin: reqOrigin,
    locale: parsed.data.locale,
    returnPath: parsed.data.returnPath,
    uid: parsed.data.uid,
    email: parsed.data.email,
  });

  const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: form.toString(),
  });

  const payload = (await stripeRes.json()) as {
    id?: string;
    url?: string;
    error?: { message?: string };
  };

  if (!stripeRes.ok || !payload.url) {
    return NextResponse.json(
      {
        error: payload.error?.message || "Failed to create Stripe Checkout session.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    sessionId: payload.id,
    url: payload.url,
    testMode: secretKey.startsWith("sk_test_"),
  });
}
