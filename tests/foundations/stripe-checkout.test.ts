import { describe, expect, it } from "vitest";
import {
  buildStripeCheckoutFormBody,
  CheckoutRequestSchema,
} from "@/lib/stripe/checkout";

describe("Stripe Test Checkout helper", () => {
  it("validates checkout payloads strictly and rejects absolute redirect manipulation", () => {
    expect(
      CheckoutRequestSchema.safeParse({
        uid: "user_123",
        locale: "ru",
        returnPath: "/audit/ledgerlane",
      }).success
    ).toBe(true);

    expect(
      CheckoutRequestSchema.safeParse({
        returnPath: "https://evil.example/phish",
      }).success
    ).toBe(false);
  });

  it("builds Stripe checkout form parameters with client_reference_id and return URLs", () => {
    const form = buildStripeCheckoutFormBody({
      priceId: "price_test_9usd",
      origin: "https://funnellens-pied.vercel.app/",
      locale: "en",
      returnPath: "/audit/ledgerlane",
      uid: "uid_abc",
      email: "user@example.com",
    });

    expect(form.get("mode")).toBe("payment");
    expect(form.get("line_items[0][price]")).toBe("price_test_9usd");
    expect(form.get("client_reference_id")).toBe("uid_abc");
    expect(form.get("customer_email")).toBe("user@example.com");
    expect(form.get("success_url")).toBe(
      "https://funnellens-pied.vercel.app/audit/ledgerlane?lang=en&checkout=success"
    );
    expect(form.get("cancel_url")).toBe(
      "https://funnellens-pied.vercel.app/audit/ledgerlane?lang=en&checkout=canceled"
    );
  });
});
