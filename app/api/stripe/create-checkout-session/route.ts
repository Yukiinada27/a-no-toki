import { NextResponse } from 'next/server';

// Dummy stripe checkout session creation endpoint. Returns placeholder URL.
export async function POST(request: Request) {
  const { priceId } = await request.json();
  // In production, call Stripe API with secret key and return the session URL
  return NextResponse.json({ url: 'https://checkout.stripe.com/pay/dummy-session' });
}