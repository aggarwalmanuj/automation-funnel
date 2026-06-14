import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/next";
import { ApplyModal } from "./components/ApplyModal";
import { CookieConsent } from "./components/CookieConsent";
import { FacebookPixelTracker } from "@/components/facebook-pixel";
import "./globals.css";

/**
 * Meta Pixel id, hard-validated before it's interpolated into an inline
 * script: pixel ids are purely numeric, so anything else (a malicious or
 * mistyped env var) would be template injection. Invalid/missing → the whole
 * pixel setup is a no-op, so local dev and previews work without env vars.
 */
const rawPixelId = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;
const FB_PIXEL_ID = rawPixelId && /^\d{6,20}$/.test(rawPixelId) ? rawPixelId : undefined;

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
      // The inline <head> script adds the "js" class before React hydrates,
      // so the live class list never matches the server HTML. Intentional.
      suppressHydrationWarning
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
        {FB_PIXEL_ID && (
          <>
            <Script id="fb-pixel" strategy="afterInteractive">
              {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${FB_PIXEL_ID}');
fbq('track', 'PageView');`}
            </Script>
            <noscript>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                height="1"
                width="1"
                style={{ display: "none" }}
                alt=""
                src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
              />
            </noscript>
            <Suspense fallback={null}>
              <FacebookPixelTracker />
            </Suspense>
          </>
        )}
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
        <Analytics />
      </body>
    </html>
  );
}
