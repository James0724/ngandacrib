import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Review } from "@/models/Review";
import { getTokenPayload } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function serializeReview(r: {
  _id: { toString(): string };
  userId: { toString(): string };
  userName: string;
  rating: number;
  comment: string;
  approved: boolean;
  adminReply?: string;
  createdAt?: Date;
}) {
  return {
    id:         r._id.toString(),
    userId:     r.userId.toString(),
    userName:   r.userName,
    rating:     r.rating,
    comment:    r.comment,
    approved:   r.approved,
    adminReply: r.adminReply,
    date:       r.createdAt?.toISOString() ?? new Date().toISOString(),
  };
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const all = searchParams.get("all") === "true";

    const filter = all ? {} : { approved: true };
    const reviews = await Review.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json(reviews.map(serializeReview));
  } catch (err) {
    console.error("GET /api/reviews error:", err);
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const payload = getTokenPayload(req);
  if (!payload) return NextResponse.json({ error: "Unauthorized — sign in to leave a review" }, { status: 401 });

  try {
    const { rating, comment, userName } = await req.json();
    if (!rating || !comment?.trim()) {
      return NextResponse.json({ error: "Rating and comment are required" }, { status: 400 });
    }
    if (rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Rating must be between 1 and 5" }, { status: 400 });
    }

    await connectDB();
    const review = await Review.create({
      userId:   payload.userId,
      userName: userName ?? "Anonymous",
      rating,
      comment:  comment.trim(),
      approved: false,
    });

    return NextResponse.json(serializeReview({ ...review.toObject(), _id: review._id }), { status: 201 });
  } catch (err) {
    console.error("POST /api/reviews error:", err);
    return NextResponse.json({ error: "Failed to submit review" }, { status: 500 });
  }
}
