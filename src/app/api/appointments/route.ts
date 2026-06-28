import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Appointment } from "@/models/Appointment";
import { requireRole } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function serialize(a: {
  _id: { toString(): string };
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  preferredDate?: string;
  notes?: string;
  status: string;
  adminNotes?: string;
  createdAt?: Date;
}) {
  return {
    id: a._id.toString(),
    name: a.name,
    email: a.email,
    phone: a.phone,
    serviceType: a.serviceType,
    preferredDate: a.preferredDate,
    notes: a.notes,
    status: a.status,
    adminNotes: a.adminNotes,
    createdAt: a.createdAt,
  };
}

export async function GET(req: NextRequest) {
  const auth = requireRole(req, ["superadmin", "admin"]);
  if (auth instanceof NextResponse) return auth;

  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const filter: Record<string, unknown> = {};
    if (status && status !== "all") filter.status = status;

    const items = await Appointment.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json(items.map(serialize));
  } catch (err) {
    console.error("GET /api/appointments error:", err);
    return NextResponse.json({ error: "Failed to fetch appointments" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, email, phone, serviceType, preferredDate, notes } = body;

    if (!name || !email || !phone || !serviceType) {
      return NextResponse.json({ error: "Name, email, phone, and service type are required" }, { status: 400 });
    }

    const appointment = await Appointment.create({ name, email, phone, serviceType, preferredDate, notes });
    return NextResponse.json(serialize({ ...appointment.toObject(), _id: appointment._id }), { status: 201 });
  } catch (err) {
    console.error("POST /api/appointments error:", err);
    return NextResponse.json({ error: "Failed to create appointment" }, { status: 500 });
  }
}
