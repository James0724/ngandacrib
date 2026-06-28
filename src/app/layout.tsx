import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { candara, author, montbook } from "@/styles/fonts";
import "@/app/globals.css";
import NavbarConditional from "@/components/layout/NavbarConditional";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { WishlistProvider } from "@/context/WishlistContext";
import CartSidebar from "@/components/shop/CartSidebar";
import { ToastProvider } from "@/components/ui/Toast";

// Set NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX in your .env.local (and Dokploy env vars)
// to enable Google Analytics. Leave unset to disable.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const BASE_URL = "https://ngandacrib.co.ke";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default:  "Nganda Crib | Interior Designers Nairobi, Kenya",   // 47 chars — within 60-char limit
    template: "%s | Nganda Crib",
  },
  description:
    "Nganda Crib — Nairobi's trusted interior designers. We specialise in gypsum ceiling installation, office fit-outs, aluminum partitions, bespoke wardrobes, TV units, and full home renovations across Kenya.",
  keywords: [
    // Core service terms
    "interior design Nairobi",
    "interior designers Kenya",
    "gypsum ceiling installation Nairobi",
    "office fit-out Nairobi",
    "office interior design Kenya",
    "home renovation Nairobi",
    "residential interior design Kenya",
    "aluminum partitions Nairobi",
    "glass partitions Kenya",
    "bespoke wardrobe Nairobi",
    "TV unit installation Kenya",
    "kitchen cabinet design Nairobi",
    // Location targeting
    "interior design company Nairobi Kenya",
    "best interior designers Nairobi",
    "construction companies Nairobi",
    "interior décor Kenya",
    "room makeover Nairobi",
    // Commercial
    "commercial interior design Nairobi",
    "hotel interior design Kenya",
    "restaurant interior design Nairobi",
  ],
  authors: [{ name: "Nganda Crib", url: BASE_URL }],
  creator: "Nganda Crib",
  publisher: "Nganda Crib",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    title:       "Nganda Crib | Interior Design & Construction in Nairobi",
    description: "Gypsum ceilings, office fit-outs, aluminum partitions, bespoke wardrobes and full home renovations — crafted in Nairobi, delivered across Kenya.",
    url:         BASE_URL,
    siteName:    "Nganda Crib",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Nganda Crib Interior Design — Nairobi, Kenya" }],
    locale:      "en_KE",
    type:        "website",
  },
  twitter: {
    card:        "summary_large_image",
    title:       "Nganda Crib | Interior Design & Construction in Nairobi",
    description: "Gypsum ceilings, office fit-outs, aluminum partitions and full home renovations in Nairobi, Kenya.",
    images:      ["/og-image.jpg"],
  },
  alternates: {
    canonical: BASE_URL,
  },
};

// ── WebSite structured data ──────────────────────────────────────────────────
// Critical for sitelinks: tells Google this is the primary website and enables
// the sitelinks searchbox. SiteNavigationElement maps main nav for Google.
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      name: "Nganda Crib",
      url: BASE_URL,
      description: "Nairobi's trusted interior designers — gypsum ceilings, office fit-outs, partitions, wardrobes and full renovations across Kenya.",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${BASE_URL}/projects?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "ItemList",
      name: "Main Navigation",
      itemListElement: [
        { "@type": "SiteNavigationElement", position: 1, name: "Home",     url: BASE_URL },
        { "@type": "SiteNavigationElement", position: 2, name: "Services", url: `${BASE_URL}/services` },
        { "@type": "SiteNavigationElement", position: 3, name: "Projects", url: `${BASE_URL}/projects` },
        { "@type": "SiteNavigationElement", position: 4, name: "Shop",     url: `${BASE_URL}/shop` },
        { "@type": "SiteNavigationElement", position: 5, name: "About Us", url: `${BASE_URL}/about` },
        { "@type": "SiteNavigationElement", position: 6, name: "Contact",  url: `${BASE_URL}/contact` },
      ],
    },
  ],
};

// ── LocalBusiness structured data (schema.org) ───────────────────────────────
// Helps Google surface the business in local-pack results and Knowledge Graph.
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "InteriorDesigner"],
  name: "Nganda Crib",
  alternateName: "Nganda Cribs",
  url: BASE_URL,
  logo: `${BASE_URL}/android-chrome-512x512.png`,
  image: `${BASE_URL}/og-image.jpg`,
  description:
    "Nganda Crib is Nairobi's leading interior design and construction firm, specialising in gypsum ceilings, office fit-outs, aluminum partitions, bespoke wardrobes, and residential renovations across Kenya.",
  telephone: "+254700193799",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mombasa Road",
    addressLocality: "Nairobi",
    addressRegion: "Nairobi County",
    addressCountry: "KE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -1.321149,
    longitude: 36.854356,
  },
  areaServed: [
    { "@type": "City", name: "Nairobi" },
    { "@type": "Country", name: "Kenya" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Interior Design & Construction Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gypsum Ceiling Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Office Fit-out & Interior Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Aluminum & Glass Partitions" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bespoke Wardrobe & TV Unit Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Residential Renovation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kitchen Cabinet Design" } },
    ],
  },
  sameAs: [
    "https://www.instagram.com/ngandacrib",
    "https://www.facebook.com/ngandacrib",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${candara.variable} ${author.variable} ${montbook.variable} antialiased selection:bg-mainColor selection:text-white`}
      >
        {/* LocalBusiness structured data — parsed by Google for local search */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {/* WebSite + SiteNavigationElement — required for Google sitelinks */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />

        {/* Google Analytics 4 — only injected when GA_ID env var is set */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', { page_path: window.location.pathname });
              `}
            </Script>
          </>
        )}
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <ToastProvider>
                <NavbarConditional />
                {children}
                <Footer />
                <CartSidebar />
              </ToastProvider>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
