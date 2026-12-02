"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/dashboard";
import {
  Field,
  SaveButton,
  SettingsCard,
  SliderField,
  TextField,
  ToggleRow,
  useSettingsForm,
} from "@/components/dashboard/settings-form";
import { ImageField } from "@/components/dashboard/settings-form";
import { useAuth } from "@/context/auth-context";
import {
  DEFAULT_EMAIL,
  DEFAULT_FOOTER_ABOUT,
  DEFAULT_GA_ID,
  DEFAULT_PHONE,
  DEFAULT_SITE_NAME,
  DEFAULT_COPYRIGHT,
  type SiteSettings,
} from "@/lib/site-settings";

/**
 * Settings → General.
 *
 * Everything that used to be typed into the code: the site's name, phone,
 * WhatsApp, email and address (footer, structured data, the WhatsApp
 * fallback on listings), social links, footer text, the default page title
 * and description, the share image, Google Analytics and Search Console,
 * an announcement bar, and which homepage sections show. Empty fields keep
 * the built-in value shown as the placeholder.
 */

const KEYS: (keyof SiteSettings)[] = [
  "siteName", "tagline", "contactPhone", "contactWhatsapp", "contactEmail", "address", "officeHours",
  "socialFacebook", "socialInstagram", "socialYoutube", "socialLinkedin", "socialTiktok", "socialX",
  "footerAbout", "copyrightText",
  "seoTitle", "seoDescription", "ogImageUrl", "gaMeasurementId", "googleVerification", "bingVerification",
  "announcementEnabled", "announcementText", "announcementLink",
  "homeShowCities", "homeShowLatest", "homeLatestCount", "homeShowAgentBand", "homeShowPlans", "homeShowAgencies", "homeShowBlog", "homeShowFaq",
  "defaultCity", "listingsPerPage", "soldGraceDays", "floatingWhatsapp",
];

export default function GeneralSettingsPage() {
  const { user } = useAuth();
  const { settings, set, loading, saving, dirty, save } = useSettingsForm();

  if (user && user.role !== "ADMIN") {
    return <p className="p-6 text-sm text-muted-foreground">Only admins can change site settings.</p>;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="General settings"
        description="Contact details, social links, footer, SEO defaults, tracking and homepage sections."
        actions={<SaveButton saving={saving} disabled={loading || !dirty} onClick={() => void save(KEYS)} />}
      />

      {loading ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
        </div>
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          <div className="space-y-6">
            <SettingsCard title="Site identity">
              <TextField id="siteName" label="Site name" value={settings.siteName} placeholder={DEFAULT_SITE_NAME} maxLength={60} onChange={(v) => set("siteName", v)} hint="Used in the footer, share previews and structured data." />
              <TextField id="tagline" label="Tagline" value={settings.tagline} placeholder="Rentals only — for tenants, landlords and dealers across Pakistan." maxLength={140} onChange={(v) => set("tagline", v)} hint="The line on the right of the footer's bottom bar." />
            </SettingsCard>

            <SettingsCard title="Contact details" description="Shown in the footer and used by search engines. The WhatsApp number is also the fallback on listings that have none.">
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField id="contactPhone" label="Phone" value={settings.contactPhone} placeholder={DEFAULT_PHONE} maxLength={30} onChange={(v) => set("contactPhone", v)} />
                <TextField id="contactWhatsapp" label="WhatsApp" value={settings.contactWhatsapp} placeholder="Same as phone" maxLength={30} onChange={(v) => set("contactWhatsapp", v)} />
              </div>
              <TextField id="contactEmail" type="email" label="Email" value={settings.contactEmail} placeholder={DEFAULT_EMAIL} onChange={(v) => set("contactEmail", v)} />
              <TextField id="address" label="Office address" value={settings.address} placeholder="e.g. Office 12, Gulgasht Colony, Multan" maxLength={200} onChange={(v) => set("address", v)} />
              <TextField id="officeHours" label="Office hours" value={settings.officeHours} placeholder="e.g. Mon–Sat, 10am–7pm" maxLength={100} onChange={(v) => set("officeHours", v)} />
            </SettingsCard>

            <SettingsCard title="Social links" description="Full links, starting with https://. Empty ones are hidden.">
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField id="socialFacebook" label="Facebook" value={settings.socialFacebook} placeholder="https://facebook.com/…" onChange={(v) => set("socialFacebook", v)} />
                <TextField id="socialInstagram" label="Instagram" value={settings.socialInstagram} placeholder="https://instagram.com/…" onChange={(v) => set("socialInstagram", v)} />
                <TextField id="socialYoutube" label="YouTube" value={settings.socialYoutube} placeholder="https://youtube.com/@…" onChange={(v) => set("socialYoutube", v)} />
                <TextField id="socialLinkedin" label="LinkedIn" value={settings.socialLinkedin} placeholder="https://linkedin.com/company/…" onChange={(v) => set("socialLinkedin", v)} />
                <TextField id="socialTiktok" label="TikTok" value={settings.socialTiktok} placeholder="https://tiktok.com/@…" onChange={(v) => set("socialTiktok", v)} />
                <TextField id="socialX" label="X (Twitter)" value={settings.socialX} placeholder="https://x.com/…" onChange={(v) => set("socialX", v)} />
              </div>
            </SettingsCard>

            <SettingsCard title="Footer">
              <Field label="About text" htmlFor="footerAbout" hint="The short paragraph under the footer logo.">
                <Textarea id="footerAbout" rows={3} maxLength={400} value={settings.footerAbout} placeholder={DEFAULT_FOOTER_ABOUT} onChange={(e) => set("footerAbout", e.target.value)} />
              </Field>
              <TextField id="copyrightText" label="Copyright line" value={settings.copyrightText} placeholder={DEFAULT_COPYRIGHT} maxLength={150} onChange={(v) => set("copyrightText", v)} hint="{year} becomes the current year." />
            </SettingsCard>
          </div>

          <div className="space-y-6">
            <SettingsCard title="SEO defaults" description="Only for pages without their own title and description (most pages have their own). Empty keeps the current ones — change with care, the site is ranked.">
              <TextField id="seoTitle" label="Default page title" value={settings.seoTitle} placeholder="PakHotels | Buy, Sell & Rent Property" maxLength={70} onChange={(v) => set("seoTitle", v)} hint={`${settings.seoTitle.length}/70 characters`} />
              <Field label="Default meta description" htmlFor="seoDescription" hint={`${settings.seoDescription.length}/200 characters`}>
                <Textarea id="seoDescription" rows={3} maxLength={200} value={settings.seoDescription} placeholder="PakHotels is a property buying and selling marketplace across Pakistan…" onChange={(e) => set("seoDescription", e.target.value)} />
              </Field>
              <ImageField label="Share image" hint="Shown when a page is shared on WhatsApp or Facebook. 1200×630 works best." value={settings.ogImageUrl} onChange={(v) => set("ogImageUrl", v)} previewClassName="w-40" />
            </SettingsCard>

            <SettingsCard title="Tracking & verification">
              <TextField id="gaMeasurementId" label="Google Analytics ID" value={settings.gaMeasurementId} placeholder={DEFAULT_GA_ID} onChange={(v) => set("gaMeasurementId", v.toUpperCase())} hint="Looks like G-XXXXXXXXXX. Empty keeps the current one." />
              <Field label="Google Search Console" htmlFor="googleVerification" hint={<>Paste the whole <code>&lt;meta&gt;</code> tag, just its code, or the HTML file name (<code>google….html</code>) — all work. Several properties? One per line. In Search Console use a <strong>URL-prefix</strong> property (a Domain property is verified by DNS instead).</>}>
                <Textarea id="googleVerification" rows={2} value={settings.googleVerification} placeholder={'<meta name="google-site-verification" content="…" />'} onChange={(e) => set("googleVerification", e.target.value)} />
              </Field>
              <Field label="Bing Webmaster Tools" htmlFor="bingVerification" hint={<>The <code>msvalidate.01</code> tag or its code.</>}>
                <Textarea id="bingVerification" rows={2} value={settings.bingVerification} placeholder={'<meta name="msvalidate.01" content="…" />'} onChange={(e) => set("bingVerification", e.target.value)} />
              </Field>
            </SettingsCard>

            <SettingsCard title="Announcement bar" description="A one-line message above the header on every page — an offer, a holiday notice, a new feature.">
              <ToggleRow label="Show announcement" checked={settings.announcementEnabled} onChange={(v) => set("announcementEnabled", v)} />
              <TextField id="announcementText" label="Message" value={settings.announcementText} placeholder="e.g. Post your first property free this month" maxLength={160} onChange={(v) => set("announcementText", v)} />
              <TextField id="announcementLink" label="Link (optional)" value={settings.announcementLink} placeholder="/packages or https://…" onChange={(v) => set("announcementLink", v)} />
            </SettingsCard>

            <SettingsCard title="Listings">
              <SliderField id="listingsPerPage" label="Listings per page" unit="" value={settings.listingsPerPage} min={6} max={48} onChange={(v) => set("listingsPerPage", v)} hint="On the search results pages, before “Show more”." />
              <SliderField id="soldGraceDays" label="Days a rented listing stays in search" unit=" days" value={settings.soldGraceDays} min={0} max={90} onChange={(v) => set("soldGraceDays", v)} hint="It stays marked “Sold out” with contact hidden; after this it leaves the lists. Its own page always stays up." />
              <ToggleRow label="Floating WhatsApp button" hint="A WhatsApp chat button in the corner of every public page, to your WhatsApp number above." checked={settings.floatingWhatsapp} onChange={(v) => set("floatingWhatsapp", v)} />
            </SettingsCard>

            <SettingsCard title="Homepage" description="Turn sections on or off.">
              <TextField id="defaultCity" label="Default city in the search" value={settings.defaultCity} placeholder="lahore" maxLength={60} onChange={(v) => set("defaultCity", v)} hint="Pre-selected in the homepage search." />
              <div className="grid gap-2">
                <ToggleRow label="Popular cities" checked={settings.homeShowCities} onChange={(v) => set("homeShowCities", v)} />
                <ToggleRow label="Latest rentals" checked={settings.homeShowLatest} onChange={(v) => set("homeShowLatest", v)} />
                {settings.homeShowLatest && (
                  <SliderField id="homeLatestCount" label="Latest rentals shown" unit="" value={settings.homeLatestCount} min={4} max={16} onChange={(v) => set("homeLatestCount", v)} />
                )}
                <ToggleRow label="“Have a property to rent out?” band" checked={settings.homeShowAgentBand} onChange={(v) => set("homeShowAgentBand", v)} />
                <ToggleRow label="Packages for dealers" hint="The plan cards, the same as on /packages." checked={settings.homeShowPlans} onChange={(v) => set("homeShowPlans", v)} />
                <ToggleRow label="Verified agencies" hint="Agencies on a plan with the spotlight benefit. Hidden while there are none." checked={settings.homeShowAgencies} onChange={(v) => set("homeShowAgencies", v)} />
                <ToggleRow label="Blog articles" checked={settings.homeShowBlog} onChange={(v) => set("homeShowBlog", v)} />
                <ToggleRow label="FAQ" checked={settings.homeShowFaq} onChange={(v) => set("homeShowFaq", v)} />
              </div>
            </SettingsCard>
          </div>
        </div>
      )}
    </div>
  );
}
