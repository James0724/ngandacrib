import { Metadata } from "next";
import PageHeroSection from "@/components/PageHeroSection";
import { ProjectsGallery } from "@/components/projects/ProjectsGallery";
import { getProjects } from "@/lib/data";
import Link from "next/link";

// Always render server-side.  ISR's advantage (edge-cached HTML) only applies
// on platforms with an edge CDN (Vercel, Cloudflare).  On a self-hosted VPS
// the Next.js in-memory cache lives on the same single server, so force-dynamic
// is equivalent in effect but avoids build-time DB access entirely.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Interior Design Projects Portfolio | Nganda Crib",
  description:
    "Explore Nganda Crib's completed interior design projects — gypsum ceilings, office fit-outs, residential renovations, bespoke wardrobes and more across Nairobi and Kenya.",
  keywords: [
    "interior design portfolio Nairobi",
    "completed interior projects Kenya",
    "gypsum ceiling projects Nairobi",
    "office renovation portfolio Kenya",
    "residential interior design portfolio",
    "bespoke wardrobe projects Nairobi",
    "before and after interior design Kenya",
  ],
  openGraph: {
    title:       "Interior Design Projects Portfolio | Nganda Crib",
    description: "Explore our completed interior design projects across Nairobi and Kenya.",
    url:         "https://ngandacrib.co.ke/projects",
    images:      [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  alternates: { canonical: "https://ngandacrib.co.ke/projects" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home",     item: "https://ngandacrib.co.ke" },
    { "@type": "ListItem", position: 2, name: "Projects", item: "https://ngandacrib.co.ke/projects" },
  ],
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageHeroSection
        title="Our Projects"
        description="Signature Work"
        url="/assets/images/Ngandacrib1.jpg"
      />

      {/* Gallery — interactive modal/filter lives in the Client Component */}
      <section className="py-24 md:py-40">
        <div className="container mx-auto px-4">
          <ProjectsGallery projects={projects} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-highlight">
        <div className="container mx-auto px-4 text-center">
          <p className="text-amber-700 text-[10px] uppercase tracking-[0.35em] font-bold mb-4">
            Start Your Project
          </p>
          <h2 className="text-4xl md:text-6xl font-author font-light text-slate-900 mb-10 leading-tight">
            Your space could be{" "}
            <span className="italic font-serif text-amber-700">next.</span>
          </h2>
          <Link
            href="/contact"
            className="group relative inline-block overflow-hidden bg-slate-900 text-white px-10 py-5 font-bold uppercase text-[11px] tracking-[0.2em]"
          >
            <span className="relative z-10">Book a Consultation</span>
            <div className="absolute inset-0 bg-amber-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </Link>
        </div>
      </section>
    </main>
  );
}
