import { ImageResponse } from 'next/og';

/*
 * /og?title=…&sub=… — a 1200×630 share card for a page that has no photo of
 * its own (city lists, kinds of stay, policies). Same look as the site-wide
 * card in opengraph-image.tsx, with the page's own headline.
 */
export const runtime = 'edge';

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = clip((searchParams.get('title') || 'Hotels across Pakistan').trim(), 90);
  const sub = clip((searchParams.get('sub') || 'Real room prices · Verified guest reviews · Book online').trim(), 110);
  const size = title.length > 52 ? 62 : title.length > 34 ? 72 : 84;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#ffffff', padding: 72, fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ width: 72, height: 72, borderRadius: 18, background: '#6d28d9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="50" height="50" viewBox="0 0 100 100">
                <path d="M18 76 V36 a5 5 0 0 1 10 0 V54 H80 a5 5 0 0 1 5 5 V76 a5 5 0 0 1 -10 0 V71 H28 V76 a5 5 0 0 1 -10 0 Z" fill="#ffffff" />
                <rect x="32" y="40" width="44" height="11" rx="5.5" fill="#ffffff" />
              </svg>
            </div>
            <span style={{ fontSize: 40, fontWeight: 700, color: '#1c1033' }}>PakHotels</span>
          </div>
          <div style={{ display: 'flex', padding: '10px 22px', borderRadius: 999, background: '#d9c6ff', color: '#1c1033', fontSize: 24, fontWeight: 700 }}>pakhotels.pk</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <span style={{ fontSize: size, fontWeight: 700, color: '#1c1033', lineHeight: 1.04, letterSpacing: -2 }}>{title}</span>
          <span style={{ fontSize: 30, color: '#6b6480', lineHeight: 1.3 }}>{sub}</span>
        </div>
        <div style={{ display: 'flex', height: 10, borderRadius: 999, background: 'linear-gradient(90deg, #6d28d9, #8b5cf6, #d9c6ff)' }} />
      </div>
    ),
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=604800' } },
  );
}
