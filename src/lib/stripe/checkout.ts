import { z } from "zod";

export const CheckoutRequestSchema = z
  .object({
    uid: z.string().trim().min(1).max(128).optional(),
    email: z.string().email().optional(),
    locale: z.enum(["en", "ru", "kk", "zh", "es"]).optional().default("en"),
    returnPath: z.string().trim().startsWith("/").max(200).optional().default("/"),
  })
  .strict();

export function buildStripeCheckoutFormBody(input: {
  priceId: string;
  origin: string;
  locale: string;
  returnPath: string;
  uid?: string;
  email?: string;
}): URLSearchParams {
  const cleanOrigin = input.origin.replace(/\/$/, "");
  const cleanPath = input.returnPath.split("?")[0] || "/";
  const successUrl = `${cleanOrigin}${cleanPath}?lang=${encodeURIComponent(input.locale)}&checkout=success`;
  const cancelUrl = `${cleanOrigin}${cleanPath}?lang=${encodeURIComponent(input.locale)}&checkout=canceled`;

  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("line_items[0][price]", input.priceId);
  form.set("line_items[0][quantity]", "1");
  form.set("success_url", successUrl);
  form.set("cancel_url", cancelUrl);

  const clientRef = input.uid || "demo-guest";
  form.set("client_reference_id", clientRef);
  form.set("metadata[uid]", clientRef);

  if (input.email) {
    form.set("customer_email", input.email);
  }

  return form;
}
