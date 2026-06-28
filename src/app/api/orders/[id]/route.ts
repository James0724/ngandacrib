import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Order } from "@/models/Order";
import { Product } from "@/models/Product";
import { requireRole } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const VALID_STATUSES = ["pending", "dispatched", "delivered"] as const;
type ValidStatus = (typeof VALID_STATUSES)[number];

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireRole(req, ["superadmin", "admin"]);
  if (auth instanceof NextResponse) return auth;

  const { id } = await params;
  try {
    const { status } = await req.json();
    if (!VALID_STATUSES.includes(status as ValidStatus)) {
      return NextResponse.json({ error: "Invalid status. Must be: pending, dispatched, or delivered" }, { status: 400 });
    }

    await connectDB();
    const existing = await Order.findById(id);
    if (!existing) return NextResponse.json({ error: "Order not found" }, { status: 404 });

    // If moving back from dispatched/delivered to pending, restore stock
    const wasProgressed = existing.status !== "pending";
    const revertingToPending = status === "pending" && wasProgressed;

    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
    if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });

    if (revertingToPending) {
      for (const item of existing.items) {
        await Product.findByIdAndUpdate(item.productId, {
          $inc: { quantity: item.quantity },
        });
      }
    }

    return NextResponse.json({ id: order._id.toString(), status: order.status });
  } catch (err) {
    console.error("PUT /api/orders/[id] error:", err);
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 });
  }
}
