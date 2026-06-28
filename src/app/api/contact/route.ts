import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ContactMessage } from "@/models/ContactMessage";
import { requireRole } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function serialize(m: {
  _id: { toString(): string };
  name: string;
  email: string;
  message: string;
  read: boolean;
  adminReply?: string;
  createdAt?: Date;
}) {
  return { id: m._id.toString(), name: m.name, email: m.email, message: m.message, read: m.read, adminReply: m.adminReply, createdAt: m.createdAt };
}

export async function GET(req: NextRequest) {
  const auth = requireRole(req, ["superadmin", "admin"]);
  if (auth instanceof NextResponse) return auth;

  try {
    await connectDB();
    const items = await ContactMessage.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(items.map(serialize));
  } catch (err) {
    console.error("GET /api/contact error:", err);
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and message are required" }, { status: 400 });
    }

    const msg = await ContactMessage.create({ name, email, message });
    return NextResponse.json(serialize({ ...msg.toObject(), _id: msg._id }), { status: 201 });
  } catch (err) {
    console.error("POST /api/contact error:", err);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
