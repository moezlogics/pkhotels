import type { Metadata } from 'next';
import { INDEX, NOINDEX, ogImage } from '@/lib/seo/robots';
import HotelsListing from '@/components/hotel/HotelsListing';
import { archiveTitle } from '@/lib/hotels';
import { searchHotels } from '@/lib/hotels-server';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const FILTERS = ['q', 'type', 'stars', 'amenities', 'minPrice', 'maxPrice', 'couples', 'foreigners', 'minRating', 'sort', 'checkIn', 'page'];

/* Filtered and dated versions of /hotels/ are for people, not for the index: one canonical page. */
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const sp = await searchParams;
  const filtered = FILTERS.some((k) => sp[k]);
  const cheapest = await searchHotels({ limit: 1, sort: 'price_asc', minPrice: 500 });
  const title = archiveTitle('Hotels in Pakistan', cheapest?.total ?? 0, cheapest?.items?.[0]?.minPrice);
  return {
    title: { absolute: title },
    description: 'Compare hotels in Lahore, Islamabad, Karachi, Multan and more: nightly room prices, photos, house rules and guest reviews in one place. Book a room in a minute.',
    alternates: { canonical: '/hotels' },
    openGraph: { title, url: '/hotels', images: [ogImage('Hotels in Pakistan', 'Compare nightly room prices, photos and guest reviews')] },
    twitter: { card: 'summary_large_image', images: [ogImage('Hotels in Pakistan', 'Compare nightly room prices, photos and guest reviews')] },
    robots: filtered ? NOINDEX : INDEX,
  };
}

export default async function HotelsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  return (
    <HotelsListing
      sp={sp}
      page={page}
      basePath="/hotels"
      title={typeof sp.q === 'string' && sp.q ? `Hotels matching “${sp.q}”` : 'Hotels in Pakistan'}
      intro="Real prices per night, rooms you can reserve now, and you pay at the hotel."
    />
  );
}
