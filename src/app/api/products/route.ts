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
  createdAt?: Date;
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
    createdAt:   p.createdAt,
  };
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");

    const filter: Record<string, unknown> = {};
    if (category && category !== "All") filter.category = category;
    if (featured === "true") filter.featured = true;

    const products = await Product.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json(products.map(serializeProduct));
  } catch (err) {
    console.error("GET /api/products error:", err);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = requireRole(req, ["superadmin", "admin"]);
  if (auth instanceof NextResponse) return auth;

  try {
    await connectDB();
    const body = await req.json();
    const { name, description, category, price, buyingPrice, images, properties, quantity, featured } = body;

    if (!name || !description || !category || price == null || !images?.length) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    if (images.length < 1 || images.length > 3) {
      return NextResponse.json({ error: "Provide between 1 and 3 images" }, { status: 400 });
    }

    const product = await Product.create({
      name,
      description,
      category,
      price:       Number(price),
      buyingPrice: Number(buyingPrice ?? 0),
      images,
      properties:  properties ?? [],
      quantity:    Number(quantity ?? 0),
      featured:    featured ?? false,
    });

    return NextResponse.json(
      serializeProduct({ ...product.toObject(), _id: product._id }),
      { status: 201 },
    );
  } catch (err) {
    console.error("POST /api/products error:", err);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
