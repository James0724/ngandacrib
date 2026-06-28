import { Metadata } from "next";
import PageHeroSection from "@/components/PageHeroSection";
import WhyChooseUs from "@/components/homepage/WhyChooseUs";
import { ShopClient } from "@/components/shop/ShopClient";
import { getProducts, getApprovedReviews } from "@/lib/data";

// Always render server-side.  ISR's advantage (edge-cached HTML) only applies
// on platforms with an edge CDN (Vercel, Cloudflare).  On a self-hosted VPS
// the Next.js in-memory cache lives on the same single server, so force-dynamic
// is equivalent in effect but avoids build-time DB access entirely.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Interior Design Shop — Décor & Materials | Nganda Crib",
  description:
    "Shop premium interior design materials and décor in Kenya — gypsum boards, designer wallpapers, flooring, lighting, and more. Fast delivery across Nairobi and Kenya.",
  keywords: [
    "interior design shop Kenya",
    "buy gypsum boards Nairobi",
    "designer wallpaper Kenya",
    "interior décor shop Nairobi",
    "flooring materials Kenya",
    "ceiling materials Nairobi",
    "home décor online Kenya",
    "interior design products Nairobi",
  ],
  openGraph: {
    title:       "Interior Design Shop — Décor & Materials | Nganda Crib",
    description: "Premium interior design materials and décor delivered across Nairobi and Kenya.",
    url:         "https://ngandacrib.co.ke/shop",
    images:      [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  alternates: { canonical: "https://ngandacrib.co.ke/shop" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://ngandacrib.co.ke" },
    { "@type": "ListItem", position: 2, name: "Shop", item: "https://ngandacrib.co.ke/shop" },
  ],
};

export default async function ShopPage() {
  // Both fetches run in parallel
  const [products, reviews] = await Promise.all([
    getProducts(),
    getApprovedReviews(),
  ]);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageHeroSection
        title="Shop"
        description="Quality Done Right"
        url="/assets/images/aboutpage.jpg"
      />

      {/* All interactivity (filter, cart, modal, review form) lives in ShopClient */}
      <ShopClient products={products} initialReviews={reviews} />

      <WhyChooseUs />
    </main>
  );
}
