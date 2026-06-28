import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Appointment } from "@/models/Appointment";
import { Callback } from "@/models/Callback";
import { ContactMessage } from "@/models/ContactMessage";
import { requireRole } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = requireRole(req, ["superadmin", "admin"]);
  if (auth instanceof NextResponse) return auth;

  try {
    await connectDB();
    const [appointments, callbacks, messages] = await Promise.all([
      Appointment.countDocuments({ status: "new" }),
      Callback.countDocuments({ status: "pending" }),
      ContactMessage.countDocuments({ read: false }),
    ]);

    return NextResponse.json({
      appointments,
      callbacks,
      messages,
      total: appointments + callbacks + messages,
    });
  } catch (err) {
    console.error("GET /api/admin/notifications error:", err);
    return NextResponse.json({ appointments: 0, callbacks: 0, messages: 0, total: 0 });
  }
}
