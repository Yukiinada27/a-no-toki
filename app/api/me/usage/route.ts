import { NextResponse } from 'next/server';

// Dummy usage API. Returns remaining quota and expiry timestamp.
export async function GET() {
  // For demonstration we return static values.
  return NextResponse.json({
    quotaTotal: 20,
    quotaUsed: 0,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  });
}