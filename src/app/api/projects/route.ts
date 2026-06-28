import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Project } from "@/models/Project";
import { requireRole } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function serializeProject(p: {
  _id: { toString(): string };
  title: string;
  description?: string;
  siteLocation: string;
  coverImage: { url: string; publicId?: string };
  category: string;
  year?: string;
  resources: { type: string; src: string; publicId?: string; title: string; category: string }[];
  published: boolean;
  sortOrder: number;
  createdAt?: Date;
}) {
  return {
    id:           p._id.toString(),
    title:        p.title,
    description:  p.description ?? "",
    siteLocation: p.siteLocation,
    coverImage:   p.coverImage,
    category:     p.category,
    year:         p.year,
    resources:    p.resources,
    published:    p.published,
    sortOrder:    p.sortOrder,
    createdAt:    p.createdAt,
  };
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const all = searchParams.get("all") === "true";

    const filter = all ? {} : { published: true };
    const projects = await Project.find(filter).sort({ sortOrder: 1, createdAt: -1 }).lean();
    return NextResponse.json(projects.map(serializeProject));
  } catch (err) {
    console.error("GET /api/projects error:", err);
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = requireRole(req, ["superadmin", "admin"]);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await req.json();
    const { title, description, siteLocation, coverImage, category, year, resources, published, sortOrder } = body;

    if (!title || !siteLocation || !coverImage?.url || !category) {
      return NextResponse.json({ error: "Missing required project fields" }, { status: 400 });
    }

    await connectDB();
    const project = await Project.create({
      title,
      description:  description ?? "",
      siteLocation,
      coverImage,
      category,
      year,
      resources:  resources ?? [],
      published:  published ?? true,
      sortOrder:  sortOrder ?? 0,
    });

    return NextResponse.json(serializeProject({ ...project.toObject(), _id: project._id }), { status: 201 });
  } catch (err) {
    console.error("POST /api/projects error:", err);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
