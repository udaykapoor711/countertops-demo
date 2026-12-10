import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import SiteHeader from "./_components/SiteHeader";
import SiteFooter from "./_components/SiteFooter";
import "./globals.css";

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const display = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Coastal Countertops & Tile | Countertops and Tile in Bluffton, SC",
    template: "%s | Coastal Countertops & Tile",
  },
  description:
    "Countertops and tile for kitchens, baths and outdoor spaces in Bluffton, SC. For a showroom appointment, call Denise at 248-760-1948 or Brittney at 843-540-2900.",
  // Pre-launch: keep every page out of search indexes. No canonical is set on purpose.
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#10302e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={`${body.variable} ${display.variable}`}>
      <body className="min-h-screen bg-paper">
        {/* Full-width page; the wrapper is a size container so the wordmark can scale to it */}
        <div className="flex min-h-screen flex-col overflow-x-clip [container-type:inline-size]">
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
