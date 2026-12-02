import type { Metadata } from 'next';
import StaticPageView from '@/components/StaticPageView';
import { pageMetadata } from '@/lib/seo/page-seo';

// Text edited in Dashboard → Static Pages shows up within 5 minutes (and after a build made while the API was down).
export const revalidate = 300;

/*
 * /privacy-policy — the text is edited in Dashboard → Static Pages (slug "privacy-policy"), as
 * are its Meta Title and Meta Description; the values here are the fallback.
 */

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata('privacy-policy', {
    title: 'Privacy Policy — How Guest and Hotel Data Is Used',
    description: 'What we collect when you search, book a room or list a hotel, why we need it, who sees it (only the hotel you book) and how to have it deleted.',
    path: '/privacy-policy',
  });
}

export default function PrivacyPolicyPage() {
  return (
    <StaticPageView
      slug="privacy-policy"
      title="Privacy Policy"
      fallback={<p className="mt-4 text-[16.5px] leading-relaxed text-neutral-700">This page is being updated. For any question, please see our <a href="/contact" className="text-ink hover:underline">contact page</a>.</p>}
    />
  );
}
