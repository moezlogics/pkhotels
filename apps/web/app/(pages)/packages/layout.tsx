import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/page-seo";

/* Editable from Static Pages under the slug "packages". */
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("packages", {
    title: "Hotel Listing Plans — Free to List, Low Commission",
    description:
      "Compare hotel listing plans: start free, or move to Standard or Premium for 5% or 0% commission, advance payments, seasonal prices and featured placement.",
    path: "/packages",
    keywords: ["list hotel pakistan", "low commission hotel booking site", "hotel listing plans pakistan", "online hotel bookings for hotels"],
  });
}

export default function PackagesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
