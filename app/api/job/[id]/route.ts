import { NextResponse } from 'next/server';

interface JobParams {
  id: string;
}

export async function GET(
  request: Request,
  { params }: { params: JobParams }
) {
  const { id } = params;
  // In a real implementation, query the job status by id
  return NextResponse.json({
    status: 'done',
    downloadUrl: '/dummy/video.mp4',
  });
}