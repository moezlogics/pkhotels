'use client';

import { useEffect } from 'react';

/*
 * Every WhatsApp message sent from the site says where it came from.
 *
 * Leads from several sites land on the same WhatsApp, and a bare "is this
 * available?" says nothing about which site or which listing it is about.
 * So a message to a number from any public page ends with the page it was
 * sent from: "Sent from <site>: <page link>". One listener for the whole site
 * (mounted in the root layout) catches every wa.me link, however it was
 * built; code that opens WhatsApp itself calls withPageRef().
 *
 * Left as they are: a message that already holds a link to this site, a
 * share with no number ("wa.me/?text=…"), and the dashboard, where the
 * office writes to its own users.
 */

const WA_HOSTS = ['wa.me', 'api.whatsapp.com', 'whatsapp.com', 'web.whatsapp.com'];

/** The same WhatsApp link, with the page it was sent from added to its message. */
export function withPageRef(href: string): string {
  if (typeof window === 'undefined') return href;
  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return href;
  }
  const host = url.hostname.replace(/^www\./, '');
  if (!WA_HOSTS.includes(host)) return href;
  const number = host === 'wa.me' ? url.pathname.replace(/\//g, '') : url.searchParams.get('phone') ?? '';
  if (!/\d{6,}/.test(number)) return href;
  if (window.location.pathname.startsWith('/dashboard')) return href;

  const site = window.location.host.replace(/^www\./, '');
  const text = url.searchParams.get('text') ?? '';
  if (text.includes(site)) return href;
  const page = `${window.location.origin}${window.location.pathname}${window.location.search}`;
  const message = `${text.trim() ? `${text.trim()}\n\n` : ''}Sent from ${site}: ${page}`;

  // Built by hand: URLSearchParams writes spaces as "+", which WhatsApp can show as-is.
  const rest = [...url.searchParams.entries()]
    .filter(([k]) => k !== 'text')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`);
  return `${url.origin}${url.pathname}?${[...rest, `text=${encodeURIComponent(message)}`].join('&')}`;
}

export default function WhatsAppRef() {
  useEffect(() => {
    const tag = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      const next = withPageRef(a.href);
      if (next !== a.href) a.href = next;
    };
    // Capture: runs before the link is followed (left, middle and right click).
    document.addEventListener('click', tag, true);
    document.addEventListener('auxclick', tag, true);
    document.addEventListener('contextmenu', tag, true);
    return () => {
      document.removeEventListener('click', tag, true);
      document.removeEventListener('auxclick', tag, true);
      document.removeEventListener('contextmenu', tag, true);
    };
  }, []);
  return null;
}
