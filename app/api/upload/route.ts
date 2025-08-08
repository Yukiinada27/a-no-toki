import { NextResponse } from 'next/server';

// Dummy upload endpoint. In a real implementation this would return a signed URL and metadata.
export async function POST() {
  return NextResponse.json({
    uploadUrl: 'https://example.com/upload',
    meta: { estimatedSize: 0 },
  });
}