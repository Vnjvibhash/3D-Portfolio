import { NextResponse } from 'next/server';
import { buildAtsResumeText } from '@/lib/ats-resume';

export const dynamic = 'force-static';

/**
 * Serves the clean plain-text `.txt` ATS resume format for direct download.
 */
export function GET() {
  const textContent = buildAtsResumeText();

  return new NextResponse(textContent, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Disposition': 'attachment; filename="Vivek_Kumar_ATS_Resume.txt"',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
