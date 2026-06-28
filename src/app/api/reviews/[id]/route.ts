import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Review } from "@/models/Review";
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
    const { approved, adminReply } = await req.json();
    const update: Record<string, unknown> = {};
    if (typeof approved === "boolean") update.approved = approved;
    if (typeof adminReply === "string") update.adminReply = adminReply.trim();

    await connectDB();
    const review = await Review.findByIdAndUpdate(id, update, { new: true });
    if (!review) return NextResponse.json({ error: "Review not found" }, { status: 404 });

    return NextResponse.json({
      id:         review._id.toString(),
      approved:   review.approved,
      adminReply: review.adminReply,
    });
  } catch (err) {
    console.error("PUT /api/reviews/[id] error:", err);
    return NextResponse.json({ error: "Failed to update review" }, { status: 500 });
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
    const review = await Review.findByIdAndDelete(id);
    if (!review) return NextResponse.json({ error: "Review not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/reviews/[id] error:", err);
    return NextResponse.json({ error: "Failed to delete review" }, { status: 500 });
  }
}
