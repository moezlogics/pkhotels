import { serverApi, isNotFoundError } from '@/lib/server-api';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StaticPageView from '@/components/StaticPageView';
import { getSiteSettings } from '@/lib/site-settings.server';
import { INDEX, NOINDEX, ogImage } from '@/lib/seo/robots';
import { stripBrand } from '@/lib/seo/page-seo';

/*
 * Pages from Dashboard → Static Pages at their own address (/cookie-policy,
 * /safety-tips, …). Rendered on first visit, then cached; the API refreshes
 * them on edit. The title is the page's own — never with the site name.
 */
export const revalidate = 600;
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_BASE_URL || 'https://pakhotels.pk').replace(/\/$/, '');

/** File-like requests that reach this route (favicon.png, a stray .map) are 404s, not pages. */
function isStaticFile(slug: string): boolean {
  return slug.includes('.') || slug === 'og-image' || slug === 'favicon';
}

const plain = (html?: string) => String(html ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

async function getPage(slug: string) {
  try {
    const page = await serverApi.getPageBySlug(slug);
    // Drafts are not public.
    if (!page || (page.status && page.status !== 'PUBLISHED')) return null;
    return page;
  } catch (error) {
    if (isNotFoundError(error)) return null;
    throw error;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (isStaticFile(slug)) return { title: 'Not found', robots: NOINDEX };
  const page = await getPage(slug);
  if (!page) return { title: 'Page not found', robots: NOINDEX };

  const settings = await getSiteSettings();
  const title = stripBrand((page.metaTitle || page.title || '').trim());
  const text = page.metaDescription || page.excerpt || plain(page.content);
  const description = text.length > 160 ? `${text.slice(0, 157).replace(/\s+\S*$/, '')}…` : text;
  const canonical = page.canonicalUrl || `${SITE}/${slug}`;
  const image = page.featuredImage || settings.ogImageUrl || ogImage(title);
  return {
    title: { absolute: title },
    description,
    ...(page.keywords?.length ? { keywords: page.keywords } : {}),
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: 'article', siteName: settings.siteName || 'PakHotels', locale: 'en_PK', images: [{ url: image }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    robots: INDEX,
  };
}

export default async function CustomPage({ params }: PageProps) {
  const { slug } = await params;
  if (isStaticFile(slug)) notFound();
  const page = await getPage(slug);
  if (!page) notFound();
  return <StaticPageView slug={slug} title={page.title} page={page} />;
}
