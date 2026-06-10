import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { ApplyModal } from "./components/ApplyModal";
import { CookieConsent } from "./components/CookieConsent";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tetranoodle.com"),
  title: {
    default: "You can't hire your way out of being the bottleneck",
    template: "%s · TetraNoodle Technologies",
  },
  description:
    "Harvard Business Review: founders spend 68% of their time on operational work instead of growth. A diagnostic-first, private AI operating system you own, built so the business runs without you at the center. Join the waitlist for a free Clarity Call with Manuj.",
  keywords: [
    "business automation",
    "operations automation",
    "founder bottleneck",
    "private AI vault",
    "AI operating system",
    "automation consulting",
  ],
  authors: [{ name: "TetraNoodle Technologies" }],
  openGraph: {
    title: "You can't hire your way out of being the bottleneck",
    description:
      "Founders spend 68% of their time on operational work, not growth. A diagnostic-first, private AI operating system you own. Join the waitlist for a free Clarity Call.",
    type: "website",
    siteName: "TetraNoodle Technologies",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "You can't hire your way out of being the bottleneck",
    description:
      "A diagnostic-first, private AI operating system you own, built so the business runs without you at the center. Join the waitlist.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Mark JS as available before paint so scroll-reveal styles apply
            without hiding content from no-JS users or crawlers. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--btn-bg)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
        {/* Mounted once for every route so header/footer CTAs work site-wide */}
        <ApplyModal />
        <CookieConsent />
      </body>
    </html>
  );
}
