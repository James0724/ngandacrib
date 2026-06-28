/**
 * Server-only data-fetching layer.
 *
 * All functions in this file run exclusively on the server (Server Components,
 * Route Handlers, Server Actions).  They return plain serialisable objects —
 * never Mongoose Documents — so they can be safely passed as props across the
 * Server → Client Component boundary.
 *
 * Callers should add `export const revalidate = N` on their page/layout to
 * control ISR caching.  These functions themselves do no caching.
 */

import { connectDB } from "./mongodb";
import { Project } from "@/models/Project";
import { Product } from "@/models/Product";
import { Review } from "@/models/Review";
import type { Project as ProjectData, Product as ProductData, Review as ReviewData } from "@/types";

// ── Projects ─────────────────────────────────────────────────────────────────

/** Maps a raw Mongoose Project doc to a plain serialisable object. */
function mapProject(p: {
  _id: { toString(): string };
  title: string;
  description?: string;
  siteLocation: string;
  coverImage: { url: string };
  category: string;
  year?: string;
  resources: { type: "image" | "video"; src: string; title: string; category: string }[];
}): ProjectData {
  return {
    id:           p._id.toString(),
    title:        p.title,
    description:  p.description ?? "",
    siteLocation: p.siteLocation,
    coverImage:   { url: p.coverImage.url },
    category:     p.category,
    year:         p.year,
    // Strip resources with empty/missing src to avoid broken media in the DOM.
    resources:    p.resources
      .filter((r) => r.src && r.src.startsWith("http"))
      .map((r) => ({
        type:     r.type,
        src:      r.src,
        title:    r.title || "Untitled",
        category: r.category || "",
      })),
  };
}

export async function getProjects(): Promise<ProjectData[]> {
  await connectDB();
  const docs = await Project.find({ published: true })
    .sort({ sortOrder: 1 })
    .lean();
  return docs.map(mapProject);
}

/** Compute the URL slug for a project — must mirror projectSlug() in slugUtils.ts */
function computeSlug(title: string): string {
  return title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/**
 * Fetches a single published project by its SEO slug, plus the adjacent
 * projects (for prev/next navigation). Uses a single DB query — loads all
 * published projects in sort order, then matches by computed slug.
 */
export async function getProjectBySlug(slug: string): Promise<{
  project: ProjectData | null;
  prev: { title: string; category: string } | null;
  next: { title: string; category: string } | null;
}> {
  await connectDB();

  const all = await Project.find({ published: true })
    .sort({ sortOrder: 1 })
    .lean();

  const idx = all.findIndex((p) => computeSlug(p.title) === slug);
  if (idx === -1) return { project: null, prev: null, next: null };

  return {
    project: mapProject(all[idx]),
    prev: idx > 0
      ? { title: all[idx - 1].title, category: all[idx - 1].category }
      : null,
    next: idx < all.length - 1
      ? { title: all[idx + 1].title, category: all[idx + 1].category }
      : null,
  };
}

// ── Products ─────────────────────────────────────────────────────────────────

export async function getProducts(opts?: {
  featured?: boolean;
  limit?: number;
}): Promise<ProductData[]> {
  await connectDB();
  const filter: Record<string, unknown> = {};
  if (opts?.featured) filter.featured = true;

  let query = Product.find(filter).sort({ createdAt: -1 });
  if (opts?.limit) query = query.limit(opts.limit);

  const docs = await query.lean();

  return docs.map((p) => {
    const cover = p.images.find((i) => i.isCover) ?? p.images[0];
    return {
      id:          p._id.toString(),
      name:        p.name,
      category:    p.category,
      price:       p.price,
      img:         cover?.url ?? "",
      description: p.description,
      images:      p.images,
      properties:  p.properties ?? [],
      quantity:    p.quantity ?? 0,
      inStock:     (p.quantity ?? 0) > 0,
      featured:    p.featured,
    };
  });
}

// ── Reviews ──────────────────────────────────────────────────────────────────

export async function getApprovedReviews(): Promise<ReviewData[]> {
  await connectDB();
  const docs = await Review.find({ approved: true })
    .sort({ createdAt: -1 })
    .lean();

  return docs.map((r) => ({
    id:       r._id.toString(),
    userName: r.userName,
    rating:   r.rating,
    comment:  r.comment,
    date:     r.createdAt.toISOString(),
  }));
}
