import { NextResponse } from 'next/server';

// Dummy regenerate endpoint. Always returns ok.
export async function POST() {
  return NextResponse.json({ ok: true });
}