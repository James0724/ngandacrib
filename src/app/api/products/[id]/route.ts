import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Product } from "@/models/Product";
import { requireRole } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function serializeProduct(p: {
  _id: { toString(): string };
  name: string;
  description: string;
  category: string;
  price: number;
  buyingPrice: number;
  images: { url: string; publicId: string; isCover: boolean }[];
  properties?: { key: string; value: string }[];
  quantity: number;
  featured: boolean;
}) {
  const cover = p.images.find((i) => i.isCover) ?? p.images[0];
  return {
    id:          p._id.toString(),
    name:        p.name,
    description: p.description,
    category:    p.category,
    price:       p.price,
    buyingPrice: p.buyingPrice ?? 0,
    img:         cover.url,
    images:      p.images,
    properties:  p.properties ?? [],
    quantity:    p.quantity ?? 0,
    inStock:     (p.quantity ?? 0) > 0,
    featured:    p.featured,
  };
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireRole(req, ["superadmin", "admin"]);
  if (auth instanceof NextResponse) return auth;

  try {
    await connectDB();
    const { id } = await params;
    const body = await req.json();

    const updated = await Product.findByIdAndUpdate(
      id,
      {
        name:        body.name,
        description: body.description,
        category:    body.category,
        price:       Number(body.price),
        buyingPrice: Number(body.buyingPrice ?? 0),
        images:      body.images,
        properties:  body.properties ?? [],
        quantity:    Number(body.quantity ?? 0),
        featured:    body.featured,
      },
      { new: true, runValidators: true },
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(serializeProduct(updated as Parameters<typeof serializeProduct>[0]));
  } catch (err) {
    console.error("PUT /api/products/[id] error:", err);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireRole(req, ["superadmin", "admin"]);
  if (auth instanceof NextResponse) return auth;

  try {
    await connectDB();
    const { id } = await params;
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/products/[id] error:", err);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
