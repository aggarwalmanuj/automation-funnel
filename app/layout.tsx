import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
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
    "Custom automation for founders and operators of $1M–$50M businesses. Diagnostic first, a private AI vault you own, and the human element. Apply for a diagnostic call with Manuj.",
  keywords: [
    "business automation",
    "operations automation",
    "AI diagnostic",
    "private AI vault",
    "process automation",
    "automation consulting",
  ],
  authors: [{ name: "TetraNoodle Technologies" }],
  openGraph: {
    title: "You can't hire your way out of being the bottleneck",
    description:
      "Diagnostic-first automation for $1M–$50M operators — a private AI vault you own, plus the human element. Apply for a diagnostic call.",
    type: "website",
    siteName: "TetraNoodle Technologies",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "You can't hire your way out of being the bottleneck",
    description:
      "Diagnostic-first automation for founders and operators of $1M–$50M businesses. The diagnosis is the product.",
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
      </body>
    </html>
  );
}
