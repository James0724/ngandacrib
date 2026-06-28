import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/models/User";
import { requireRole } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireRole(req, ["superadmin"]);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  try {
    const { role, name } = await req.json();

    if (role && !["admin", "customer", "superadmin"].includes(role)) {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 });
    }
    if (role === "superadmin" && auth.role !== "superadmin") {
      return NextResponse.json({ error: "Cannot assign superadmin role" }, { status: 403 });
    }

    await connectDB();
    const user = await User.findByIdAndUpdate(
      id,
      { ...(role && { role }), ...(name && { name: name.trim() }) },
      { new: true, select: "-password" },
    );
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    return NextResponse.json({
      id:    user._id.toString(),
      name:  user.name,
      email: user.email,
      role:  user.role,
    });
  } catch (err) {
    console.error("PUT /api/users/[id] error:", err);
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireRole(req, ["superadmin"]);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  try {
    await connectDB();
    const user = await User.findById(id);
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
    if (user.role === "superadmin") {
      return NextResponse.json({ error: "Cannot delete a superadmin account" }, { status: 403 });
    }
    if (user._id.toString() === auth.userId) {
      return NextResponse.json({ error: "Cannot delete your own account" }, { status: 403 });
    }

    await user.deleteOne();
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/users/[id] error:", err);
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }
}
