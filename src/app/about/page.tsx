import { Metadata } from "next";
import AboutClient from "./AboutClient";

// SEO & GEO Optimized Metadata
export const metadata: Metadata = {
  title: "About Our Team",
  description:
    "Meet the experts at Nganda Cribs. We are skilled interior designers and construction specialists in Nairobi, providing luxury renovations and office fit-outs.",
  keywords: [
    // Location + Service (GEO-Targeted)
    "Interior Designers in Nairobi",
    "Office Fit-out Contractors Kenya",
    "Residential Renovation Experts Nairobi",

    // Specific Technical Services (Service-Targeted)
    "Gypsum Ceiling Installation Nairobi",
    "Aluminum Glass Partitioning Kenya",
    "Bespoke Kitchen Cabinetry Nairobi",
    "Acoustic Ceiling Solutions Kenya",

    // Authority & Trust (Brand-Targeted)
    "Nganda Cribs Architectural Finishes",
    "Turnkey Interior Projects Nairobi",
  ],
  openGraph: {
    title:       "About Our Team | Nganda Crib",
    description: "Meet the interior design and construction experts at Nganda Crib, Nairobi.",
    url:         "https://ngandacrib.co.ke/about",
    images:      [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  alternates: { canonical: "https://ngandacrib.co.ke/about" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home",     item: "https://ngandacrib.co.ke" },
    { "@type": "ListItem", position: 2, name: "About Us", item: "https://ngandacrib.co.ke/about" },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <AboutClient />
    </>
  );
}
