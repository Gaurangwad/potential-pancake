import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { AuthProvider } from "@/components/auth/AuthProvider";

// Fonts are self-hosted from npm (@fontsource-variable) so builds never depend
// on reaching Google Fonts, and visitors' IPs are never sent to Google.
const sans = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "100 900",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ooze — Find the money oozing out of your accounts",
    template: "%s · Ooze",
  },
  openGraph: {
    type: "website",
    siteName: "Ooze",
    title: "Ooze — Find the money oozing out of your accounts",
    description:
      "See your real monthly subscription burn in seconds — forgotten subscriptions, converted trials, duplicates and price creep. Free, no signup, statements never stored.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ooze — Find the money oozing out of your accounts",
    description: "Your real monthly subscription burn, in seconds. Free, no signup, statements never stored.",
  },
  description:
    "Upload a bank or card statement and see exactly how much you're silently spending on subscriptions every month — forgotten trials, duplicates, price creep. Statements are processed in-session and never stored.",
  applicationName: "Ooze",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#070d0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="font-sans antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
