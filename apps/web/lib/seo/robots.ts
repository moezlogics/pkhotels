import type { Metadata } from 'next';

/*
 * Robots values for every page that sets its own. A page-level `robots`
 * replaces the root layout's, so indexable pages use INDEX to keep Google's
 * large image previews and full snippets.
 */
const GOOGLE = { 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } as const;

export const INDEX: Metadata['robots'] = { index: true, follow: true, googleBot: { index: true, follow: true, ...GOOGLE } };
export const NOINDEX: Metadata['robots'] = { index: false, follow: true, googleBot: { index: false, follow: true } };
/** Private pages (a booking, your trips): not indexed, links not followed. */
export const PRIVATE: Metadata['robots'] = { index: false, follow: false, googleBot: { index: false, follow: false } };

/** A share card drawn by /og for a page without a photo of its own. */
export const ogImage = (title: string, sub?: string) =>
  `/og?title=${encodeURIComponent(title)}${sub ? `&sub=${encodeURIComponent(sub)}` : ''}`;
