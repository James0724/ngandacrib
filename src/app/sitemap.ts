import { MetadataRoute } from "next";
import { connectDB } from "@/lib/mongodb";
import { Project } from "@/models/Project";
import { projectSlug } from "@/lib/slugUtils";

const BASE = "https://ngandacrib.co.ke";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // ── Static pages ────────────────────────────────────────────────────────────
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE,                   lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${BASE}/projects`,     lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${BASE}/services`,     lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/shop`,         lastModified: now, changeFrequency: "weekly",  priority: 0.8 },
    { url: `${BASE}/about`,        lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${BASE}/contact`,      lastModified: now, changeFrequency: "monthly", priority: 0.75 },
  ];

  // ── Dynamic project pages ───────────────────────────────────────────────────
  try {
    await connectDB();
    const projects = await Project.find({ published: true })
      .select("title updatedAt")
      .lean();

    const projectPages: MetadataRoute.Sitemap = projects.map((p) => ({
      url:             `${BASE}/projects/${projectSlug({ title: p.title })}`,
      lastModified:    (p as { updatedAt?: Date }).updatedAt ?? now,
      changeFrequency: "monthly" as const,
      priority:        0.7,
    }));

    return [...staticPages, ...projectPages];
  } catch {
    // If DB is unavailable during build, return static pages only
    return staticPages;
  }
}
