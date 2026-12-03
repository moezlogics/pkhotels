import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import HotelsListing from '@/components/hotel/HotelsListing';
import { cityInfo, hotelBySlug } from '@/lib/hotels-server';
import { archiveDescription, archiveTitle, hotelPath, isSegment, SEGMENTS } from '@/lib/hotels';
import { searchHotels } from '@/lib/hotels-server';
import { INDEX, NOINDEX, ogImage } from '@/lib/seo/robots';

/*
 * /hotels/<one segment> is one of three things:
 *   a city            /hotels/lahore
 *   a kind, nationwide /hotels/guest-houses, /hotels/5-star
 *   an old hotel link /hotels/<hotel-slug>/ → 308 to /hotels/<city>/<hotel-slug>
 */
type SP = Record<string, string | string[] | undefined>;
type Props = { params: Promise<{ city: string }>; searchParams: Promise<SP> };

export const revalidate = 300;

const FILTERS = ['q', 'type', 'stars', 'amenities', 'minPrice', 'maxPrice', 'couples', 'foreigners', 'minRating', 'sort', 'checkIn', 'page'];
const filtered = (sp: SP) => FILTERS.some((k) => sp[k]);

function qs(sp: SP) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) if (typeof v === 'string' && v) p.set(k, v);
  const s = p.toString();
  return s ? `?${s}` : '';
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { city } = await params;
  const sp = await searchParams;
  const isFiltered = filtered(sp);
  if (isSegment(city)) {
    const seg = SEGMENTS[city]!;
    const h1 = seg.h1('Pakistan');
    const res = await searchHotels({ limit: 1, sort: 'price_asc', minPrice: 500, ...(seg.type ? { type: seg.type } : {}), ...(seg.stars ? { stars: seg.stars } : {}) });
    const total = res?.total ?? 0;
    const cheapest = res?.items?.[0]?.minPrice;
    const title = archiveTitle(h1, total, cheapest);
    const description = archiveDescription(h1, total, cheapest, 'Pakistan');
    const image = ogImage(h1, total > 1 ? `${total} places to stay · Compare room prices and reviews` : undefined);
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: `/hotels/${city}` },
      openGraph: { title, description, url: `/hotels/${city}`, images: [image] },
      twitter: { card: 'summary_large_image', title, description, images: [image] },
      // Same rule as the sitemap: a kind of stay with fewer than two hotels is not worth indexing yet.
      robots: isFiltered || total < 2 ? NOINDEX : INDEX,
    };
  }
  const info = await cityInfo(city);
  if (!info) return { title: 'Hotels', robots: NOINDEX };
  const h1 = `Hotels in ${info.name}`;
  const title = (info.metaTitle || '').replace(/\s*[|—–-]\s*PakHotels(\.pk)?\s*$/i, '').trim() || archiveTitle(h1, info.count, info.minPrice);
  const description = info.metaDescription || archiveDescription(h1, info.count, info.minPrice, info.name, info.areas);
  const image = info.thumbnail || ogImage(h1, info.count > 1 ? `${info.count} places to stay · Compare room prices and reviews` : 'Compare room prices and reviews');
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/hotels/${info.slug}` },
    openGraph: { title, description, url: `/hotels/${info.slug}`, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    robots: isFiltered || info.count === 0 ? NOINDEX : INDEX,
  };
}

export default async function CityOrSegment({ params, searchParams }: Props) {
  const { city } = await params;
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);

  if (isSegment(city)) {
    const seg = SEGMENTS[city]!;
    return (
      <HotelsListing
        sp={{ ...sp, ...(seg.type ? { type: seg.type } : {}), ...(seg.stars ? { stars: seg.stars } : {}) }}
        page={page}
        segment={city}
        basePath={`/hotels/${city}`}
        title={seg.h1('Pakistan')}
        intro="Real prices per night, rooms you can reserve now, and you pay at the hotel."
      />
    );
  }

  const info = await cityInfo(city);
  if (info) {
    return (
      <HotelsListing
        sp={sp}
        page={page}
        citySlug={info.slug}
        cityName={info.name}
        basePath={`/hotels/${info.slug}`}
        title={`Hotels in ${info.name}`}
        intro={`${info.count} ${info.count === 1 ? 'place' : 'places'} to stay in ${info.name}. Choose your dates to see free rooms and the price for your stay.`}
        description={info.description}
        minPrice={info.minPrice}
      />
    );
  }

  // An old single-segment hotel address.
  const h = await hotelBySlug(city);
  if (h) permanentRedirect(hotelPath(h.slug, h.citySlug) + qs(sp));
  notFound();
}
