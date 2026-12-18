import type { Metadata } from "next";

/* Account page: a title of its own, kept out of search results. */
export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
