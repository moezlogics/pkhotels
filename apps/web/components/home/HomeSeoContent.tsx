import Link from 'next/link';
import { cityPath, pkr, segmentPath } from '@/lib/hotels';
import type { CityStat } from '@/lib/hotels-server';

/*
 * The home page's reading section: what the site is, how prices work here,
 * what to check before a stay in Pakistan, and a short guide per city — with
 * the live count and cheapest room for each, so the text is never stale and
 * every city links to its own page.
 */

const CITY_NOTES: Record<string, string> = {
  lahore: 'Gulberg and MM Alam Road for restaurants and shopping, Model Town and Johar Town for quieter family stays, and the Walled City side for Badshahi Mosque and Food Street.',
  islamabad: 'Blue Area and F-6/F-7 for meetings and cafés, the sectors near Faisal Mosque for calm nights, and easy runs to Murree and the Margalla trails.',
  karachi: 'Shahrah-e-Faisal for the airport and offices, Clifton and DHA for the sea front, and Saddar for older, cheaper hotels close to everything.',
  multan: 'Cantt and Gulgasht for business trips and families, with the shrines of the old city and Hussain Agahi bazaar a short ride away.',
  rawalpindi: 'Saddar and Murree Road for budget rooms, Bahria Town and DHA for newer hotels, and the airport side for early flights.',
  murree: 'Mall Road for walks and food, Bhurban and Patriata for views and quiet, with heating and parking the two questions to ask in winter.',
  peshawar: 'University Road and Saddar for most hotels, and the old city for Qissa Khwani and Namak Mandi food.',
  faisalabad: 'Kohinoor and D Ground for business visitors, with the Clock Tower bazaars nearby.',
  naran: 'River-side rooms on the main bazaar road, open from late spring; ask about road status and hot water before you go.',
  swat: 'Mingora for convenience, Fizagat and Malam Jabba for river and snow views.',
  hunza: 'Karimabad for Baltit Fort views, Aliabad for budget stays and Gulmit for Passu Cones.',
  skardu: 'The city for shops and transport, Shangrila and Shigar for lakeside and fort stays.',
};

export default function HomeSeoContent({ cities }: { cities: CityStat[] }) {
  const listed = cities.filter((c) => c.count > 0).slice(0, 8);
  const total = cities.reduce((n, c) => n + c.count, 0);
  // Prices under Rs 500 are data-entry slips (a dollar rate, a missing zero) — not worth quoting.
  const real = (p?: number) => (p && p >= 500 ? p : 0);
  const cheapest = cities.map((c) => real(c.minPrice)).filter(Boolean).sort((a, b) => a - b)[0];

  return (
    <section aria-labelledby="about-booking" className="container mx-auto px-4 pt-14 md:pt-20">
      <div className="grid gap-8 rounded-[32px] border border-[color:var(--border)] bg-white p-6 md:grid-cols-[1fr_1.35fr] md:gap-14 md:rounded-[44px] md:p-12">
        <div>
          <p className="eyebrow">Hotel booking in Pakistan</p>
          <h2 id="about-booking" className="mt-3 text-[28px] font-bold leading-[1.05] text-ink md:text-[40px]">
            Compare hotel rooms across Pakistan, then book the one that fits
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-neutral-600">
            {total > 0 ? `${total} hotels, guest houses and resorts` : 'Hotels, guest houses and resorts'} in {cities.length > 0 ? `${cities.length} cities` : 'cities across Pakistan'}
            {cheapest ? `, with rooms starting at ${pkr(cheapest)} a night` : ''}. Each listing shows the nightly price of every room, real photos, the
            house rules that matter here and reviews from guests — so you can decide before you call anyone.
          </p>
        </div>

        <div className="space-y-6 text-[15.5px] leading-relaxed text-neutral-700">
          <div>
            <h3 className="text-[18px] font-semibold text-ink">Prices you can actually book</h3>
            <p className="mt-1.5">
              Rates are set by each hotel and shown per room, per night. Pick your dates and the list keeps only hotels with a free room, with the
              total for your stay. If a hotel adds tax on top, the room says so before you book — no “call for rates”, no surprise at the desk.
            </p>
          </div>
          <div>
            <h3 className="text-[18px] font-semibold text-ink">Rules shown before you arrive</h3>
            <p className="mt-1.5">
              Every hotel states its couples policy (families only, married couples with a nikah nama, or couple friendly), whether it hosts foreign
              passport holders, check-in and check-out times, children and extra mattresses, smoking and parking. Bring an original CNIC for each
              adult — every hotel in Pakistan asks for one.
            </p>
          </div>
          <div>
            <h3 className="text-[18px] font-semibold text-ink">Confirmed by the hotel itself</h3>
            <p className="mt-1.5">
              Your request goes straight to the hotel, which confirms it — many within minutes. The booking, the hotel&rsquo;s reply and its phone
              number stay in <Link href="/trips" className="font-medium text-ink underline decoration-primary/40 underline-offset-2 hover:decoration-primary">My trips</Link>.
              Lost the link? <Link href="/find-booking" className="font-medium text-ink underline decoration-primary/40 underline-offset-2 hover:decoration-primary">Find your booking</Link> with its reference.
            </p>
          </div>
          <div>
            <h3 className="text-[18px] font-semibold text-ink">Every kind of stay</h3>
            <p className="mt-1.5">
              From{' '}
              <Link href={segmentPath('5-star')} className="font-medium text-ink underline decoration-primary/40 underline-offset-2 hover:decoration-primary">5 star hotels</Link> and{' '}
              <Link href={segmentPath('4-star')} className="font-medium text-ink underline decoration-primary/40 underline-offset-2 hover:decoration-primary">4 star business hotels</Link> to{' '}
              <Link href={segmentPath('guest-houses')} className="font-medium text-ink underline decoration-primary/40 underline-offset-2 hover:decoration-primary">family guest houses</Link> and{' '}
              <Link href={segmentPath('apartments')} className="font-medium text-ink underline decoration-primary/40 underline-offset-2 hover:decoration-primary">serviced apartments</Link> for longer trips.
            </p>
          </div>
        </div>
      </div>

      {listed.length > 0 && (
        <div className="mt-8">
          <h2 className="text-[24px] font-bold text-ink md:text-[30px]">Where to stay in Pakistan&rsquo;s main cities</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {listed.map((c) => (
              <Link key={c.slug} href={cityPath(c.slug)} className="group rounded-[22px] border border-[color:var(--border)] bg-white p-5 transition hover:border-ink">
                <h3 className="text-[17px] font-semibold text-ink group-hover:text-primary">Hotels in {c.name}</h3>
                <p className="mt-0.5 text-[13.5px] font-medium text-neutral-500 tabular">
                  {c.count} {c.count === 1 ? 'place' : 'places'}{real(c.minPrice) ? ` · from ${pkr(c.minPrice)}` : ''}
                </p>
                {CITY_NOTES[c.slug] && <p className="mt-2 text-[14.5px] leading-relaxed text-neutral-600">{CITY_NOTES[c.slug]}</p>}
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
