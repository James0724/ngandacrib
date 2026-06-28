import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — Book a Free Consultation | Nganda Crib",
  description:
    "Get in touch with Nganda Crib for a free interior design consultation in Nairobi. We handle gypsum ceilings, office fit-outs, home renovations and more across Kenya. Reach us today.",
  keywords: [
    "contact interior designer Nairobi",
    "book interior design consultation Kenya",
    "interior design quote Nairobi",
    "free consultation interior design Kenya",
    "hire interior designer Nairobi",
    "interior renovation quote Kenya",
  ],
  openGraph: {
    title:       "Contact Us — Book a Free Consultation | Nganda Crib",
    description: "Book a free interior design consultation with Nganda Crib. Serving Nairobi and all of Kenya.",
    url:         "https://ngandacrib.co.ke/contact",
    images:      [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  alternates: { canonical: "https://ngandacrib.co.ke/contact" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home",    item: "https://ngandacrib.co.ke" },
    { "@type": "ListItem", position: 2, name: "Contact", item: "https://ngandacrib.co.ke/contact" },
  ],
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {children}
    </>
  );
}
