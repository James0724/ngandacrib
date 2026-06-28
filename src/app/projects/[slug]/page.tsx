import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHeroSection from "@/components/PageHeroSection";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { getProjectBySlug } from "@/lib/data";

const BASE_URL = "https://ngandacrib.co.ke";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { project } = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found | Nganda Crib" };

  const pageUrl = `${BASE_URL}/projects/${slug}`;
  const description =
    project.description ||
    `${project.title} — a completed ${project.category} interior design project in ${project.siteLocation} by Nganda Crib.`;

  return {
    title: `${project.title} — ${project.category} Interior Design | Nganda Crib`,
    description,
    keywords: [
      `${project.category} interior design ${project.siteLocation}`,
      `${project.category} renovation Nairobi`,
      `interior design project Kenya`,
      `${project.title} Nganda Crib`,
    ],
    openGraph: {
      title:       `${project.title} | Nganda Crib Interior Design`,
      description,
      url:         pageUrl,
      images:      [{ url: project.coverImage.url, width: 1200, height: 630, alt: project.title }],
      type:        "article",
    },
    twitter: {
      card:        "summary_large_image",
      title:       `${project.title} | Nganda Crib`,
      description,
      images:      [project.coverImage.url],
    },
    alternates: { canonical: pageUrl },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const { project, prev, next } = await getProjectBySlug(slug);

  if (!project) notFound();

  const pageUrl = `${BASE_URL}/projects/${slug}`;

  // ── Structured data ──────────────────────────────────────────────────────
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home",     item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${BASE_URL}/projects` },
      { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
    ],
  };

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description:
      project.description ||
      `${project.category} interior design project in ${project.siteLocation} by Nganda Crib.`,
    image: project.coverImage.url,
    url: pageUrl,
    creator: { "@type": "Organization", name: "Nganda Crib", url: BASE_URL },
    locationCreated: {
      "@type": "Place",
      name: project.siteLocation,
      address: { "@type": "PostalAddress", addressCountry: "KE" },
    },
    genre: project.category,
    ...(project.year ? { dateCreated: project.year } : {}),
  };

  return (
    <main>
      {/* Structured data — parsed by Google, invisible to visitors */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }}
      />

      {/* Cover image becomes the full-width page hero */}
      <PageHeroSection
        title={project.title}
        description={project.category}
        url={project.coverImage.url}
      />

      {/* Interactive gallery, filter, lightbox, and prev/next nav */}
      <ProjectDetail project={project} prev={prev} next={next} />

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
