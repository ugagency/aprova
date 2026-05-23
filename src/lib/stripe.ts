import Stripe from "stripe";

export const ATS_PRICE_BRL = 490;

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function createCheckoutSession(
  userId: string,
  resumeId?: string,
): Promise<string> {
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "brl",
          product_data: { name: "Geracao ATS - 1 credito" },
          unit_amount: ATS_PRICE_BRL,
        },
        quantity: 1,
      },
    ],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?payment=success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?payment=cancelled`,
    metadata: {
      userId,
      ...(resumeId ? { resumeId } : {}),
    },
  });

  if (!session.url) throw new Error("Stripe nao retornou URL de checkout");
  return session.url;
}
