import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import Footer from "./_components/Footer";
import Navbar from "./_components/navber";
import PageTransition from "./_components/motion/PageTransition";
import GoogleAnalytics from "./_components/GoogleAnalytics";
import SmoothScroll from "./_components/SmoothScroll";
import FloatingBottomBar from "./_components/FloatingBottomBar";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";
import { foundingDate, founders } from "@/data/team";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const defaultTitle = "Tyrand | AI Automation & Custom Software Agency, Helsinki";
const defaultDescription =
  "Custom AI agents, CRM and SaaS platforms built in Helsinki for startups and scale-ups. 8 shipped case studies, NDA from day one. Get a project estimate.";

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: "%s | Tyrand",
  },
  description: defaultDescription,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: site.url,
    title: defaultTitle,
    description: defaultDescription,
    siteName: site.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  icons: {
    icon: "/image/tyrand_logo.jpeg",
    apple: "/image/tyrand_logo.jpeg",
  },
  alternates: {
    canonical: "/",
  },
};

const organizationSchema: Record<string, unknown> = {
  "@type": "Organization",
  "@id": "https://tyrand.dev/#organization",
  name: site.name,
  url: site.url,
  logo: site.logo,
  description: site.description,
  knowsAbout: site.knowsAbout,
  ...(site.socialProfiles.length > 0
    ? { sameAs: site.socialProfiles.map((p) => p.url) }
    : {}),
  ...(foundingDate ? { foundingDate } : {}),
  ...(founders.length > 0
    ? {
        founder: founders.map((f) => ({
          "@type": "Person",
          name: f.name,
          ...(f.url ? { url: f.url } : {}),
        })),
      }
    : {}),
};

const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    organizationSchema,
    {
      "@type": "WebSite",
      "@id": "https://tyrand.dev/#website",
      url: site.url,
      name: site.name,
      publisher: { "@id": "https://tyrand.dev/#organization" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ colorScheme: "dark" }}>
      <head>
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
      </head>
      <body className={`${geistSans.variable} ${playfair.variable} antialiased`}>
        <JsonLd data={siteGraph} />
        <GoogleAnalytics />
        <SmoothScroll />
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <FloatingBottomBar />
      </body>
    </html>
  );
}
