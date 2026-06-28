import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interior Design & Construction Services | Nganda Crib",
  description:
    "Nganda Crib delivers expert interior design services in Nairobi — gypsum ceiling installation, office fit-outs, aluminum & glass partitions, bespoke wardrobes, kitchen cabinetry, and full residential renovations across Kenya.",
  keywords: [
    "interior design services Nairobi",
    "gypsum ceiling installation Kenya",
    "office fit-out services Nairobi",
    "aluminum partitions Kenya",
    "glass partitions Nairobi",
    "bespoke wardrobe installation Kenya",
    "kitchen cabinet design Nairobi",
    "residential renovation Kenya",
    "commercial interior design Nairobi",
    "interior décor services Kenya",
    "ceiling design Nairobi",
    "TV unit design Kenya",
  ],
  openGraph: {
    title:       "Interior Design & Construction Services | Nganda Crib",
    description: "Gypsum ceilings, office fit-outs, partitions, wardrobes and full renovations in Nairobi, Kenya.",
    url:         "https://ngandacrib.co.ke/services",
    images:      [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  alternates: { canonical: "https://ngandacrib.co.ke/services" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home",     item: "https://ngandacrib.co.ke" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://ngandacrib.co.ke/services" },
  ],
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {children}
    </>
  );
}
