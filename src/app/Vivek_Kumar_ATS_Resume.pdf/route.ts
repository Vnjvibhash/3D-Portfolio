import { NextResponse } from 'next/server';
import { buildAtsResumePdf } from '@/lib/ats-resume';

export const dynamic = 'force-static';

/**
 * Serves the static single-column ATS-friendly PDF resume for direct download.
 */
export function GET() {
  const pdfBytes = buildAtsResumePdf();

  return new NextResponse(Buffer.from(pdfBytes), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Vivek_Kumar_ATS_Resume.pdf"',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
