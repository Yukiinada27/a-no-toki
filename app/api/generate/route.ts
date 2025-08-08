import { NextResponse } from 'next/server';

interface GenerateRequestBody {
  subjectType: string;
  motionPreset: string;
  assetUrl: string;
}

// Dummy generate API. Returns a fake jobId.
export async function POST(request: Request) {
  const body = (await request.json()) as GenerateRequestBody;
  // In a real implementation you would enqueue a job for processing.
  return NextResponse.json({ jobId: 'dummy-job-id' });
}