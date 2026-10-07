import type { Metadata } from "next";
import { SiteNav } from "@/components/nav/SiteNav";
import { Footer } from "@/components/Footer";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import { archivo, inter, newsreader, jetbrainsMono } from "@/lib/fonts";
import "./globals.css";

const DESCRIPTION = "Software engineering + research portfolio.";

// metadataBase resolves relative OG/twitter image and canonical URLs
// against SITE_URL. title.template appends the site suffix to each
// route's short title.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  openGraph: {
    title: SITE_NAME,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      {/* The base page background texture (globals.css `.grain`) lives on body. */}
      <body className="relative min-h-full flex flex-col grain">
        <SiteNav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
