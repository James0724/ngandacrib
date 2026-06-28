// app/api/google-reviews/route.ts
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  // Correct Place ID for Ngandacrib
  const PLACE_ID = "ChIJUz_fTj8XKhARF-8N_e-O-K0";
  const API_KEY = process.env.GOOGLE_MAPS_API_KEY;

  if (!API_KEY) {
    return NextResponse.json({ error: "API Key missing" }, { status: 500 });
  }

  // We add 'user_ratings_total' to get the count of reviews
  const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=reviews,rating,user_ratings_total&key=${API_KEY}`;

  try {
    const response = await fetch(url, { next: { revalidate: 3600 } }); // Cache for 1 hour
    const data = await response.json();

    if (data.status !== "OK") {
      console.error("Google API Error:", data.status, data.error_message);
      return NextResponse.json(
        { error: data.error_message || "Google API Error" },
        { status: 400 },
      );
    }

    const reviews =
      data.result?.reviews?.map((rev: any) => ({
        name: rev.author_name,
        text: rev.text,
        rating: rev.rating,
        time: rev.relative_time_description,
        avatar: rev.profile_photo_url,
      })) ?? [];

    console.log(reviews);

    return NextResponse.json({
      reviews,
      overallRating: data.result.rating,
      totalReviews: data.result.user_ratings_total,
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}
