import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Project } from "@/models/Project";
import { requireRole } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireRole(req, ["superadmin", "admin"]);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  try {
    const body = await req.json();
    const { title, description, siteLocation, coverImage, category, year, resources, published, sortOrder } = body;

    // Strip resources whose src is missing or not a valid URL.
    // This prevents partially-uploaded or failed-upload entries from being
    // persisted, which would render broken images/videos in the DOM.
    type RawResource = { type?: string; src?: string; title?: string; category?: string; publicId?: string };
    const validResources = resources
      ? (resources as RawResource[]).filter(
          (r) =>
            r.src &&
            typeof r.src === "string" &&
            r.src.startsWith("http") &&
            (r.type === "image" || r.type === "video"),
        )
      : undefined;

    await connectDB();
    const project = await Project.findByIdAndUpdate(
      id,
      {
        ...(title        && { title }),
        ...(description !== undefined && { description }),
        ...(siteLocation && { siteLocation }),
        ...(coverImage   && { coverImage }),
        ...(category     && { category }),
        ...(year !== undefined  && { year }),
        ...(validResources    && { resources: validResources }),
        ...(published !== undefined && { published }),
        ...(sortOrder !== undefined && { sortOrder }),
      },
      { new: true },
    );

    if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
    return NextResponse.json({
      id:           project._id.toString(),
      title:        project.title,
      description:  project.description ?? "",
      siteLocation: project.siteLocation,
      coverImage:   project.coverImage,
      category:     project.category,
      year:         project.year,
      resources:    project.resources,
      published:    project.published,
      sortOrder:    project.sortOrder,
    });
  } catch (err) {
    console.error("PUT /api/projects/[id] error:", err);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireRole(req, ["superadmin", "admin"]);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  try {
    await connectDB();
    const project = await Project.findByIdAndDelete(id);
    if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/projects/[id] error:", err);
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
