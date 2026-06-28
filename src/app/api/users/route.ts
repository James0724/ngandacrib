import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/models/User";
import { requireRole, hashPassword } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = requireRole(req, ["superadmin", "admin"]);
  if (auth instanceof NextResponse) return auth;

  try {
    await connectDB();
    const users = await User.find({}).select("-password").sort({ createdAt: -1 }).lean();
    return NextResponse.json(
      users.map((u) => ({
        id:        u._id.toString(),
        name:      u.name,
        email:     u.email,
        role:      u.role,
        createdAt: u.createdAt,
      })),
    );
  } catch (err) {
    console.error("GET /api/users error:", err);
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = requireRole(req, ["superadmin"]);
  if (auth instanceof NextResponse) return auth;

  try {
    const { name, email, password, role } = await req.json();
    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email and password are required" }, { status: 400 });
    }
    if (!["admin", "customer"].includes(role ?? "customer")) {
      return NextResponse.json({ error: "Invalid role. Allowed: admin, customer" }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
    }

    await connectDB();
    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return NextResponse.json({ error: "Email already in use" }, { status: 409 });
    }

    const hashed = await hashPassword(password);
    const user = await User.create({
      name:     name.trim(),
      email:    email.toLowerCase().trim(),
      password: hashed,
      role:     role ?? "customer",
    });

    return NextResponse.json(
      {
        id:    user._id.toString(),
        name:  user.name,
        email: user.email,
        role:  user.role,
      },
      { status: 201 },
    );
  } catch (err) {
    console.error("POST /api/users error:", err);
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}
