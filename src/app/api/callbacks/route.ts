import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Callback } from "@/models/Callback";
import { requireRole } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function serialize(c: {
  _id: { toString(): string };
  name: string;
  phone: string;
  status: string;
  adminNotes?: string;
  createdAt?: Date;
}) {
  return { id: c._id.toString(), name: c.name, phone: c.phone, status: c.status, adminNotes: c.adminNotes, createdAt: c.createdAt };
}

export async function GET(req: NextRequest) {
  const auth = requireRole(req, ["superadmin", "admin"]);
  if (auth instanceof NextResponse) return auth;

  try {
    await connectDB();
    const items = await Callback.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(items.map(serialize));
  } catch (err) {
    console.error("GET /api/callbacks error:", err);
    return NextResponse.json({ error: "Failed to fetch callbacks" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, phone } = body;

    if (!name || !phone) {
      return NextResponse.json({ error: "Name and phone are required" }, { status: 400 });
    }

    const callback = await Callback.create({ name, phone });
    return NextResponse.json(serialize({ ...callback.toObject(), _id: callback._id }), { status: 201 });
  } catch (err) {
    console.error("POST /api/callbacks error:", err);
    return NextResponse.json({ error: "Failed to create callback request" }, { status: 500 });
  }
}
