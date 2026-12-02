/*
 * Data the setup jobs put in place once (see setup.service.ts). Editable
 * afterwards from the dashboard — these are only the starting values.
 */

/** Benefits per plan, matched by name. Prices and limits are not touched. */
export const PLAN_BENEFITS: Record<string, { perks: Record<string, unknown>; features: string[]; description?: string }> = {
  free: {
    perks: { verifiedBadge: false, teamMembers: 0, socialLinks: false, brandedProfile: false, autoPublish: false, spotlight: false, highlight: false },
    description: 'Start listing today — no card needed. Your listing stays live for a month; renew it for free.',
    features: [
      '1 live listing at a time',
      'Photos and a walkthrough video on every listing',
      'A map on your listing when you add a location',
      'Shown on city, area and size pages',
      'Call and WhatsApp buttons on your listing',
      'Your own agent profile page with a share link',
      'Views and enquiry stats',
    ],
  },
  starter: {
    perks: { verifiedBadge: false, teamMembers: 0, socialLinks: true, brandedProfile: false, autoPublish: false, spotlight: false, highlight: false },
    description: 'For landlords and new dealers with a few rentals.',
    features: [
      '5 live listings',
      '1 featured listing — pinned above the rest, with a Featured tag',
      'Social media links on your profile (Facebook, Instagram, YouTube, TikTok, website)',
      'Photos and a walkthrough video on every listing',
      'Pinned on the map on the listing page',
      'Views and enquiry stats',
      'Valid 1 month',
    ],
  },
  dealer: {
    perks: { verifiedBadge: false, teamMembers: 0, socialLinks: true, brandedProfile: true, autoPublish: false, spotlight: false, highlight: true },
    description: 'For working rental dealers who list every week.',
    features: [
      '15 live listings',
      '3 featured listings — pinned above the rest, with a Featured tag',
      'Social links on your profile',
      "Listed above Free and Starter on your city's dealers page",
      'Profile share button for WhatsApp and Facebook',
      'Pinned on the map on the listing page',
      'Views and enquiry stats per listing',
      'Valid 1 month',
    ],
  },
  agency: {
    perks: { verifiedBadge: true, teamMembers: 3, socialLinks: true, brandedProfile: true, autoPublish: true, spotlight: true, highlight: false },
    description: 'For established agencies with a few agents.',
    features: [
      '40 live listings',
      '10 featured listings — pinned above the rest, with a Featured tag',
      'Verified badge on your profile, every listing and every listing card',
      'Listings go live instantly — no waiting for review',
      'Spotlight in "Verified agencies" on the homepage and agents page',
      'Social links on your profile',
      "In the agencies section at the top of your city's dealers page",
      'Views and enquiry stats per listing',
      'Valid 1 month',
    ],
  },
  'agency plus': {
    perks: { verifiedBadge: true, teamMembers: 10, socialLinks: true, brandedProfile: true, autoPublish: true, spotlight: true, highlight: false },
    description: 'For bigger agencies with a team of agents.',
    features: [
      '100 live listings, shared by your team',
      '25 featured listings — pinned above the rest, with a Featured tag',
      'Up to 10 agent accounts — each agent manages their own listings, you see all of them',
      'Verified badge for you and every agent of your agency',
      'Listings go live instantly — no waiting for review',
      'Spotlight in "Verified agencies" on the homepage and agents page',
      'Agency profile with your team and social links',
      "Top of your city's dealers page, with your agents ranked first",
      'Views and enquiry stats per listing and per agent',
      'Valid 1 month',
    ],
  },
};

const p = (text: string) => `<p>${text}</p>`;
const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const h2 = (t: string) => `<h2>${t}</h2>`;
const a = (href: string, text: string) => `<a href="${href}">${text}</a>`;

/*
 * The site's own pages (Dashboard → Static Pages). Created when missing, and
 * refreshed while nobody has edited them (setup job static-pages-v2). Meta
 * titles never carry the site name; meta descriptions stay within 160
 * characters (the schema rejects longer ones).
 */
export const STATIC_PAGES: { slug: string; title: string; metaTitle: string; metaDescription: string; content: string }[] = [
  {
    slug: 'about',
    title: 'About PakHotels',
    metaTitle: 'About Us — An Online Hotel Booking Site Built for Pakistan',
    metaDescription: 'Why we built a hotel booking site for Pakistan: live room prices, house rules shown up front, reviews from real stays and bookings the hotel confirms itself.',
    content: [
      p('PakHotels is a hotel booking website made in Pakistan, for the way people here travel. You can compare hotels, guest houses, resorts and serviced apartments city by city, see what each room costs per night, and send a booking that the hotel confirms itself.'),
      h2('The problem we set out to fix'),
      p('Finding a room in Pakistan used to mean a string of WhatsApp messages, a price that changed once you arrived, and no way of knowing whether the hotel accepted families, couples or foreign guests until you were standing at the counter. International booking sites helped a little, but they ask for a card, charge hotels 15–20%, and rarely explain the rules that matter locally.'),
      h2('What we do differently'),
      ul([
        '<strong>Room prices, not "call for rates".</strong> Every room shows its nightly rate. Choose dates and you see the total for your stay.',
        '<strong>Local rules up front.</strong> Couples policy, CNIC and passport requirements, check-in times, children, parking and power backup are on every hotel page.',
        '<strong>No card needed.</strong> You pay the hotel directly — at check-in, or as an advance into the hotel\'s own account when it asks for one. We never hold guests\' money.',
        '<strong>Reviews you can weigh.</strong> Reviews from guests who booked and stayed through the site carry a "Stayed here" mark.',
      ]),
      h2('For hotels'),
      p(`Listing is free. Hotels on the Free plan pay a small commission only on stays that actually happen, and our monthly plans lower that to 5% or 0% while adding advance payments, seasonal prices and featured placement. Owners confirm bookings from their phone and keep their guests\' details. ${a('/list-your-hotel', 'List your hotel')} or compare the ${a('/packages', 'plans')}.`),
      h2('Where we are'),
      p(`We started with Lahore, Islamabad, Karachi and Multan and are adding hotels in Rawalpindi, Murree, the northern valleys and other cities every week. Questions or feedback? ${a('/contact', 'Get in touch')} — a person reads every message.`),
    ].join(''),
  },
  {
    slug: 'contact',
    title: 'Contact us',
    metaTitle: 'Contact Us — Booking Help, Hotel Listings & Support',
    metaDescription: 'Call, WhatsApp or email our team for help with a hotel booking, listing or claiming your hotel, plans and invoices, or to report a problem with a stay.',
    content: [
      p('Our team answers calls and WhatsApp messages every day. The quickest way to reach us is WhatsApp — send your booking reference if your question is about a stay.'),
      h2('Guests'),
      ul([
        `Look up a booking any time with its reference on ${a('/find-booking', 'Find my booking')}, or open ${a('/trips', 'My trips')} when you are signed in.`,
        'For changes after a hotel has confirmed, call or WhatsApp the hotel from your booking page — it holds your room and can change it fastest.',
        'If a hotel refused a confirmed booking at check-in, or the room was very different from its listing, tell us within 7 days with your reference and photos.',
      ]),
      h2('Hotel owners'),
      ul([
        `Add your property from ${a('/list-your-hotel', 'List your hotel')}. Already on the site but not managing it? Use "Claim this hotel" on its page.`,
        'For invoices, payment proofs, plans and boosts, write to us from your dashboard or on WhatsApp with your hotel name.',
      ]),
      h2('Advertising and partnerships'),
      p('Tourism boards, travel companies and brands that want to reach travellers in Pakistan can email us with a short note about what they have in mind.'),
    ].join(''),
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    metaTitle: 'Privacy Policy — How Guest and Hotel Data Is Used',
    metaDescription: 'What we collect when you search, book a room or list a hotel, why we need it, who sees it (only the hotel you book) and how to have it deleted.',
    content: [
      p('This policy explains what information PakHotels collects, why, and what you can ask us to do with it. It applies to the website and to messages we send you.'),
      h2('What we collect'),
      ul([
        '<strong>Your account:</strong> name, mobile number, email, and your Google profile name and picture if you sign in with Google.',
        '<strong>Your bookings:</strong> hotel, room, dates, number of guests, special requests, and — for foreign guests — nationality, because hotels must register foreign nationals with the police.',
        '<strong>Payment proofs:</strong> screenshots you upload when you send an advance to a hotel, or when a hotel pays an invoice to us. We never ask for or store card numbers.',
        '<strong>Hotel listings:</strong> the details, photos, prices and bank or wallet accounts an owner adds.',
        '<strong>Usage:</strong> pages viewed, searches, the device and browser, and an approximate location from your time zone (used to suggest currency and phone formats).',
      ]),
      h2('Who sees your details'),
      p('When you book, the hotel you booked receives your name, phone number, email and booking details so it can confirm and receive you. Nobody else does. We do not sell personal data, and we do not share it with advertisers.'),
      p('Service providers that run parts of the site for us — hosting, email and SMS delivery, analytics — process data only on our instructions. We disclose information to authorities only when Pakistani law requires it.'),
      h2('How long we keep it'),
      p('Bookings and payment records are kept for as long as tax and accounting rules require. Account details are kept until you delete your account; reviews stay public under your first name unless you ask us to remove them.'),
      h2('Your choices'),
      ul([
        'Update your name, phone and email from your account at any time.',
        'Turn browser notifications off in your browser settings.',
        `Ask for a copy of your data, or for your account to be deleted, through our ${a('/contact', 'contact page')}. We reply within 30 days.`,
      ]),
      h2('Cookies'),
      p(`We use a small number of cookies to keep you signed in and to measure how the site is used. See the ${a('/cookie-policy', 'cookie policy')} for the list.`),
      h2('Changes'),
      p('If we change how we use personal data, we update this page and the date at the top. Significant changes are announced on the site.'),
    ].join(''),
  },
  {
    slug: 'terms',
    title: 'Terms of Service',
    metaTitle: 'Terms of Service — Booking and Listing Rules',
    metaDescription: 'The rules for guests who book rooms and for hotels that list: confirmations, payment at the hotel, advances, cancellations, reviews and commission.',
    content: [
      p('These terms apply to everyone who uses PakHotels — guests who search and book, and hotels, guest houses and resorts that list. By creating an account or sending a booking you agree to them.'),
      h2('1. What PakHotels does'),
      p('PakHotels is a platform that lets guests find and book rooms directly with hotels. The hotel is the provider of your stay: it sets its prices and rules, confirms or declines bookings, and is responsible for the room and service you receive. PakHotels is not a party to the stay itself.'),
      h2('2. Bookings'),
      ul([
        'An account is needed to book, so your booking and the hotel\'s reply are kept in one place.',
        'A booking is a request until the hotel confirms it. You see the status in My trips and by message.',
        'Give accurate details. Hotels may refuse guests who cannot show an original CNIC, NICOP or passport, or who do not meet the policy shown on the hotel page (for example its couples policy).',
      ]),
      h2('3. Prices and payment'),
      ul([
        'Prices are set by the hotel per room per night. Any tax not included is shown before you book.',
        'You pay the hotel directly. Some hotels ask for an advance, paid into the hotel\'s own bank, JazzCash or Easypaisa account; PakHotels does not collect guest payments.',
        'Refunds of advances are handled by the hotel under its stated policy. See the ' + a('/refund-policy', 'refund policy') + '.',
      ]),
      h2('4. Cancellations'),
      p('You can cancel online while a booking is still waiting for the hotel. Once the hotel has confirmed, changes and cancellations go through the hotel, whose policy is shown on its page and on your booking.'),
      h2('5. Reviews'),
      p('Reviews must describe a real experience, be fair and avoid abuse, personal information and advertising. We may remove reviews that break these rules. Hotels may not offer rewards for reviews.'),
      h2('6. Hotels that list'),
      ul([
        'Listings must describe the property, rooms, prices and rules truthfully, with the property\'s own photos. See the ' + a('/listing-policy', 'listing policy') + '.',
        'Hotels must honour confirmed bookings at the price shown when the guest booked.',
        'Commission on completed stays and plan fees are invoiced monthly as described on the plans page. Unpaid invoices may pause online bookings for the hotel.',
      ]),
      h2('7. Liability'),
      p('We work to keep listings accurate but cannot guarantee every detail a hotel provides. To the extent the law allows, PakHotels is not liable for the acts of hotels or guests, or for indirect losses arising from a stay.'),
      h2('8. Law'),
      p('These terms are governed by the laws of Pakistan. We may update them; the version on this page applies from the date shown.'),
    ].join(''),
  },
  {
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    metaTitle: 'Cookie Policy — Cookies and Local Storage We Use',
    metaDescription: 'The cookies and browser storage the site uses to keep you signed in, remember saved hotels and recent searches, and count visits — and how to clear them.',
    content: [
      p('Cookies are small files a website stores in your browser. PakHotels uses as few as it can; none of them is used to sell your data.'),
      h2('Cookies we use'),
      ul([
        '<strong>Sign-in:</strong> keeps you logged in between visits. Without it you would have to sign in on every page.',
        '<strong>Preferences:</strong> remembers your recently viewed hotels, saved hotels when you are signed out, and the currency hint shown to foreign visitors. These live in your browser\'s local storage.',
        '<strong>Analytics:</strong> Google Analytics counts visits and pages so we can see what works. It sets its own cookies; IP addresses are not shown to us.',
        '<strong>Notifications:</strong> if you allow browser notifications, your browser stores a subscription so we can send booking updates.',
      ]),
      h2('Advertising'),
      p('Some pages show ads. Ad partners may use cookies to limit how often you see the same ad and to measure results. They do not receive your bookings or contact details.'),
      h2('Your control'),
      p('You can delete or block cookies in your browser settings. Blocking the sign-in cookie means you cannot stay logged in or book. Clearing local storage removes recently viewed hotels.'),
    ].join(''),
  },
  {
    slug: 'disclaimer',
    title: 'Disclaimer',
    metaTitle: 'Disclaimer — Listings, Prices and Travel Information',
    metaDescription: 'Hotels supply their own prices, photos and rules. What that means for you, how far you can rely on travel guides here, and what to check before a trip.',
    content: [
      p('PakHotels shows information supplied by hotels, guest houses and resorts. We check listings when they are added and act on reports, but the hotel is responsible for what it publishes.'),
      h2('Prices and availability'),
      p('Rates and free rooms change. The price you see when you send a booking is the one the hotel is expected to honour; if a hotel asks for more at check-in, please tell us.'),
      h2('Photos and amenities'),
      p('Photos are provided by the hotel. Amenities such as generators, hot water, heating and parking can depend on the season and on local supply. If something matters for your trip, confirm it with the hotel from your booking page.'),
      h2('Travel guides'),
      p('Our city pages and blog give general travel information — areas, distances, seasons and road conditions. Conditions in the mountains can change quickly; check official updates on roads and weather before travelling north.'),
      h2('External links'),
      p('Links to maps and other websites are for convenience. We are not responsible for their content.'),
    ].join(''),
  },
  {
    slug: 'listing-policy',
    title: 'Listing Policy',
    metaTitle: 'Listing Policy — Rules for Hotels, Guest Houses and Resorts',
    metaDescription: 'What a hotel listing must include, which photos are allowed, how prices and rules must be shown, and when a listing is paused or removed.',
    content: [
      p('These rules keep listings useful and fair for guests. They apply to every hotel, guest house, resort and apartment on PakHotels.'),
      h2('Who can list'),
      ul([
        'The owner or manager of the property, or someone they have authorised. One hotel per account.',
        'Hotels already shown on the site can be claimed by their owner with proof such as a utility bill, registration or a call from the hotel\'s listed number.',
      ]),
      h2('What a listing must show'),
      ul([
        'The real name, address and map location of the property.',
        'Every room type you sell, with its nightly price, the number of adults and children it takes, and whether tax is included.',
        'Your couples policy, ID requirements, check-in and check-out times, and whether you host foreign nationals.',
        'Photos of the property itself — no stock images, watermarks of other sites or edited views that hide its condition.',
      ]),
      h2('Not allowed'),
      ul([
        'Prices that are lower online than what you actually charge for the same room and dates.',
        'Contact details in photos or descriptions designed to move guests off the booking.',
        'Fake reviews, or reviews written by staff, owners or people paid to write them.',
        'Properties that are not open for guests, or rooms that do not exist.',
      ]),
      h2('Enforcement'),
      p('We review new listings and changes. Listings that break these rules may be edited, hidden from search or removed, and repeated problems can close an account. Hotels are told why and can reply through the dashboard.'),
    ].join(''),
  },
  {
    slug: 'refund-policy',
    title: 'Refund Policy',
    metaTitle: 'Refund Policy — Advances, Plans and Boosts',
    metaDescription: 'How advance payments to hotels are refunded, what happens when a hotel cancels, and the refund rules for hotel plans, commission invoices and boosts.',
    content: [
      h2('Guests'),
      p('PakHotels does not take payments from guests. When a hotel asks for an advance, you send it to the hotel\'s own account, and the hotel refunds it under the policy shown on its page and on your booking.'),
      ul([
        'If the hotel cancels a confirmed booking, it should refund your advance in full.',
        'If you cancel while the booking is still pending, no advance is due; if you already sent one, the hotel returns it.',
        'If a hotel does not refund an advance it owes you, contact us with your booking reference and payment proof. We follow up with the hotel and can suspend its bookings.',
      ]),
      h2('Hotels'),
      ul([
        'Monthly plan fees are not refunded once a plan period has started, but you can downgrade from the next period.',
        'Commission is charged only on stays marked completed. If a guest did not arrive, mark the booking as a no-show before the invoice date and no commission is due.',
        'Boosts that could not run because of a fault on our side are refunded for the days lost, or the days are added back.',
        'Payments sent to the wrong account or by mistake are refunded after we confirm them.',
      ]),
      p(`Questions about a payment? ${a('/contact', 'Contact us')} with the invoice number or booking reference.`),
    ].join(''),
  },
  {
    slug: 'safety-tips',
    title: 'Travel and Booking Safety Tips',
    metaTitle: 'Hotel Booking Safety Tips for Travelling in Pakistan',
    metaDescription: 'Practical checks before you book and travel: confirming the hotel, sending advances safely, ID for check-in, couples policies and trips to the north.',
    content: [
      p('Most stays go smoothly. These checks help avoid the few that do not.'),
      h2('Before you book'),
      ul([
        'Book through the hotel page and keep your booking reference. Be careful with "agents" who contact you on social media offering the same hotel for less.',
        'Read the house rules: couples policy, ID needed, check-in times and whether the hotel accepts foreign guests.',
        'Look at the review dates and the "Stayed here" mark, not just the score.',
      ]),
      h2('Sending an advance'),
      ul([
        'Send advances only to the account shown on your booking page — the hotel\'s own account. Never to a personal number given in a call or message.',
        'Upload the payment screenshot on your booking so the hotel and our team can see it.',
      ]),
      h2('At check-in'),
      ul([
        'Carry an original CNIC or NICOP for every adult; foreign guests need a passport with a valid visa. Photocopies are often refused.',
        'Married couples staying at a hotel that asks for it should carry a nikah nama or marriage certificate.',
        'Check the room before you settle the bill, and ask for a receipt.',
      ]),
      h2('Trips to the north'),
      ul([
        'Roads to Naran, Hunza and Skardu can close after rain or snow. Check the road status the day before and keep a spare night in your plans.',
        'Ask the hotel about heating, hot water and power backup, which vary by season.',
      ]),
      p(`Something went wrong? ${a('/contact', 'Tell us')} with your booking reference.`),
    ].join(''),
  },
];
