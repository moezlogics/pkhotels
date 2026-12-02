import { getSiteSettings } from '@/lib/site-settings.server';
import { verificationFiles } from '@/lib/verification';

/*
 * Google's HTML-file verification: /google1a2b3c.html (rewritten here by
 * next.config) answers with the line Google asks for — when that file name
 * is saved in Settings → General → Google Search Console. Anything else 404s.
 */
export const dynamic = 'force-dynamic';

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const name = String(file || '').toLowerCase();
  const settings = await getSiteSettings();
  if (!verificationFiles(settings.googleVerification).includes(name)) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(`google-site-verification: ${name}`, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
