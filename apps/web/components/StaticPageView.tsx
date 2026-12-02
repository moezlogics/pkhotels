import Link from 'next/link';
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { serverApi } from '@/lib/server-api';
import { getSiteSettings } from '@/lib/site-settings.server';
import { resolved, waDigits } from '@/lib/site-settings';

/*
 * Every one of the site's own pages — About, Contact, the policies and
 * guides — in one layout: breadcrumbs, the text from Dashboard → Static Pages
 * (or the built-in fallback), "last updated", a contact card and links on.
 * Each page also gets structured data for its kind: AboutPage, ContactPage
 * (with the contact point) or WebPage, plus its BreadcrumbList.
 */

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_BASE_URL || 'https://pakhotels.pk').replace(/\/$/, '');

const LINKS = [
  { href: '/hotels', label: 'All hotels' },
  { href: '/hotels/lahore', label: 'Hotels in Lahore' },
  { href: '/hotels/islamabad', label: 'Hotels in Islamabad' },
  { href: '/hotels/karachi', label: 'Hotels in Karachi' },
  { href: '/find-booking', label: 'Find my booking' },
  { href: '/safety-tips', label: 'Travel and booking safety' },
  { href: '/list-your-hotel', label: 'List your hotel' },
];

const LEGAL = [
  { href: '/privacy-policy', label: 'Privacy policy' },
  { href: '/terms', label: 'Terms of service' },
  { href: '/cookie-policy', label: 'Cookie policy' },
  { href: '/listing-policy', label: 'Listing policy' },
  { href: '/refund-policy', label: 'Refund policy' },
  { href: '/disclaimer', label: 'Disclaimer' },
];

type CmsPage = { title?: string; content?: string; updatedAt?: string; createdAt?: string; metaDescription?: string; excerpt?: string };

async function getPage(slug: string): Promise<CmsPage | null> {
  try {
    const page = await serverApi.getPageBySlug(slug);
    return page?.content ? page : null;
  } catch {
    return null;
  }
}

export default async function StaticPageView({
  slug,
  title,
  fallback,
  contactFirst = false,
  page: given,
}: {
  slug: string;
  title: string;
  fallback?: React.ReactNode;
  /** Contact page: the contact card leads, full width on phones. */
  contactFirst?: boolean;
  /** Already fetched by the caller (the CMS route), to save a request. */
  page?: CmsPage | null;
}) {
  const [page, settings] = await Promise.all([given !== undefined ? Promise.resolve(given) : getPage(slug), getSiteSettings()]);
  const r = resolved(settings);
  const heading = page?.title || title;
  const url = `${SITE}/${slug}`;
  const isLegal = LEGAL.some((l) => l.href === `/${slug}`);
  const updated = page?.updatedAt ? new Date(page.updatedAt) : null;

  const crumbs = [
    { name: 'Home', url: '/' },
    { name: heading, url: `/${slug}` },
  ];
  const kind = slug === 'about' ? 'AboutPage' : slug === 'contact' ? 'ContactPage' : 'WebPage';
  const phone = r.phone.replace(/[^\d+]/g, '');
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': kind,
        '@id': `${url}#page`,
        url,
        name: heading,
        ...(page?.metaDescription || page?.excerpt ? { description: page.metaDescription || page.excerpt } : {}),
        inLanguage: 'en-PK',
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@id': `${SITE}/#organization` },
        ...(updated ? { dateModified: updated.toISOString() } : {}),
        ...(page?.createdAt ? { datePublished: new Date(page.createdAt).toISOString() } : {}),
        breadcrumb: { '@id': `${url}#breadcrumb` },
        ...(kind === 'ContactPage'
          ? {
              mainEntity: {
                '@type': 'Organization',
                '@id': `${SITE}/#organization`,
                name: r.siteName,
                url: `${SITE}/`,
                email: r.email,
                contactPoint: [
                  { '@type': 'ContactPoint', telephone: phone, contactType: 'customer support', areaServed: 'PK', availableLanguage: ['English', 'Urdu'] },
                ],
              },
            }
          : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE}${c.url === '/' ? '/' : c.url}` })),
      },
    ],
  };

  const contact = (
    <div className="rounded-[20px] bg-white p-5 border border-[color:var(--border)]">
      <h2 className="text-[15px] font-bold text-ink">Contact us</h2>
      <ul className="mt-3 space-y-2.5 text-[14px]">
        <li>
          <a href={r.phoneHref} className="inline-flex items-center gap-2 text-slate-700 hover:text-ink">
            <Phone className="h-4 w-4 text-slate-400" /> {r.phone}
          </a>
        </li>
        <li>
          <a href={`https://wa.me/${waDigits(r.whatsapp)}`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-slate-700 hover:text-ink">
            <MessageCircle className="h-4 w-4 text-slate-400" /> WhatsApp {r.whatsapp}
          </a>
        </li>
        <li>
          <a href={`mailto:${r.email}`} className="inline-flex items-center gap-2 break-all text-slate-700 hover:text-ink">
            <Mail className="h-4 w-4 shrink-0 text-slate-400" /> {r.email}
          </a>
        </li>
        {settings.address && (
          <li className="flex items-start gap-2 text-slate-700">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" /> {settings.address}
          </li>
        )}
        {settings.officeHours && (
          <li className="flex items-start gap-2 text-slate-700">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" /> {settings.officeHours}
          </li>
        )}
      </ul>
      {contactFirst && (
        <a
          href={`https://wa.me/${waDigits(r.whatsapp)}`}
          target="_blank"
          rel="noopener"
          className="btn-shape mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] text-[15px] font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4" /> Message us on WhatsApp
        </a>
      )}
    </div>
  );

  const linkList = (title: string, links: { href: string; label: string }[]) => (
    <nav aria-label={title} className="rounded-[20px] bg-white border border-[color:var(--border)]">
      <h2 className="border-b border-[color:var(--border)] px-5 py-3 text-[15px] font-bold text-ink">{title}</h2>
      <ul className="divide-y divide-neutral-100">
        {links
          .filter((l) => l.href !== `/${slug}`)
          .map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="flex items-center justify-between px-5 py-2.5 text-[14px] text-slate-700 hover:text-ink">
                {label}
                <ArrowRight className="h-3.5 w-3.5 text-slate-300" />
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );

  return (
    <div className="container mx-auto px-4 py-6 sm:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumbs items={crumbs} />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
        <article className="min-w-0 max-w-3xl rounded-[24px] bg-white px-5 py-6 border border-[color:var(--border)] sm:px-8 sm:py-8">
          <h1 className="text-[28px] font-bold leading-tight text-ink sm:text-[36px]">{heading}</h1>
          {updated && isLegal && (
            <p className="mt-2 text-[13px] text-slate-500">
              Last updated {updated.toLocaleDateString('en-PK', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          )}
          {contactFirst && <div className="mt-5 lg:hidden">{contact}</div>}
          {page?.content ? (
            <div
              className="prose mt-5 max-w-none text-[15px] leading-relaxed text-slate-700 prose-headings:text-ink prose-a:text-primary prose-h2:mt-8 prose-h2:text-[20px]"
              dangerouslySetInnerHTML={{ __html: page.content }}
            />
          ) : (
            fallback
          )}
        </article>
        <aside className="space-y-4 lg:pt-1">
          <div className={contactFirst ? 'hidden lg:block' : ''}>{contact}</div>
          {linkList('Explore', LINKS)}
          {isLegal && linkList('Policies', LEGAL)}
        </aside>
      </div>
    </div>
  );
}
