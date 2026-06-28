import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Order } from "@/models/Order";
import { Product } from "@/models/Product";
import { getTokenPayload, requireRole } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function serializeOrder(o: {
  _id: { toString(): string };
  orderRef: string;
  userId: { toString(): string };
  userName: string;
  userEmail: string;
  phone: string;
  address: string;
  area: string;
  notes?: string;
  paymentMethod: string;
  items: { productId: string; name: string; category: string; price: number; img: string; quantity: number }[];
  total: number;
  status: string;
  createdAt?: Date;
}) {
  return {
    id:            o._id.toString(),
    orderRef:      o.orderRef,
    userId:        o.userId.toString(),
    userName:      o.userName,
    userEmail:     o.userEmail,
    phone:         o.phone,
    address:       o.address,
    area:          o.area,
    notes:         o.notes,
    paymentMethod: o.paymentMethod,
    items:         o.items,
    total:         o.total,
    status:        o.status,
    createdAt:     o.createdAt,
  };
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mine = searchParams.get("mine") === "true";

  if (mine) {
    const payload = getTokenPayload(req);
    if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
      await connectDB();
      const orders = await Order.find({ userId: payload.userId }).sort({ createdAt: -1 }).lean();
      return NextResponse.json(orders.map(serializeOrder));
    } catch (err) {
      console.error("GET /api/orders?mine=true error:", err);
      return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
    }
  }

  const auth = requireRole(req, ["superadmin", "admin"]);
  if (auth instanceof NextResponse) return auth;

  try {
    await connectDB();
    const status = searchParams.get("status");
    const filter: Record<string, unknown> = {};
    if (status && status !== "all") filter.status = status;

    const orders = await Order.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json(orders.map(serializeOrder));
  } catch (err) {
    console.error("GET /api/orders error:", err);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const payload = getTokenPayload(req);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const { userName, userEmail, phone, address, area, notes, paymentMethod, items, total } = body;

    if (!userName || !userEmail || !phone || !address || !area || !paymentMethod || !items?.length || total == null) {
      return NextResponse.json({ error: "Missing required order fields" }, { status: 400 });
    }

    await connectDB();

    // Validate stock and decrement quantity atomically
    for (const item of items as { productId: string; quantity: number; name: string }[]) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return NextResponse.json({ error: `Product "${item.name}" no longer exists` }, { status: 400 });
      }
      if (product.quantity < item.quantity) {
        return NextResponse.json(
          { error: `Not enough stock for "${item.name}". Available: ${product.quantity}` },
          { status: 400 },
        );
      }
    }

    // Decrement stock
    for (const item of items as { productId: string; quantity: number }[]) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { quantity: -item.quantity },
      });
    }

    const orderRef = `ORD-${Date.now().toString(36).toUpperCase()}`;
    const order = await Order.create({
      orderRef,
      userId: payload.userId,
      userName,
      userEmail,
      phone,
      address,
      area,
      notes,
      paymentMethod,
      items,
      total,
      status: "pending",
    });

    return NextResponse.json(serializeOrder({ ...order.toObject(), _id: order._id }), { status: 201 });
  } catch (err) {
    console.error("POST /api/orders error:", err);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
