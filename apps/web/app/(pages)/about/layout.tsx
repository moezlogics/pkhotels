import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/page-seo";

/*
 * The page's metadata lives here (it was a client component when this was
 * written). Without it the route inherited the root layout's, which is the
 * home page's title and description word for word.
 *
 * Editable from Static Pages: create a page with the slug "about" and its
 * Meta Title / Meta Description win over the fallback below.
 */
export async function generateMetadata(): Promise<Metadata> {
    return pageMetadata("about", {
    title: 'About Us — An Online Hotel Booking Site Built for Pakistan',
    description: "Why we built a hotel booking site for Pakistan: live room prices, house rules shown up front, reviews from real stays and bookings the hotel confirms itself.",
    path: "/about",
    keywords: ["about pakhotels", "hotel booking pakistan", "online hotel booking pakistan"],
  });
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
