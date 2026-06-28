import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/models/User";
import { Project } from "@/models/Project";
import { hashPassword } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SUPER_ADMIN_EMAIL = "admin@ngandacrib.co.ke";
const SUPER_ADMIN_PASSWORD = "nganda@admin2024";
const SUPER_ADMIN_NAME = "Nganda Admin";

const SEED_PROJECTS = [
  {
    title: "Rongai Residence 01",
    client: "Mr Hillary — Home Owner",
    siteLocation: "Ongata Rongai, Kenya",
    coverImage: {
      url: "https://res.cloudinary.com/dojyiyy7m/image/upload/v1769022913/wall_cover_photo.jpg",
    },
    category: "TV Unit Design & Wardrobe Installation",
    year: "2024",
    sortOrder: 0,
    resources: [
      {
        type: "image",
        src:  "https://res.cloudinary.com/dojyiyy7m/image/upload/v1769021549/wardrobe_make_over.jpg",
        title: "Wardrobe Makeover",
        category: "Wardrobe Installation",
      },
      {
        type: "video",
        src:  "https://res.cloudinary.com/dojyiyy7m/video/upload/v1769021564/Take_a_look_at_this_custom_sliding_wardrobe_we_just_completed___designed_for_style_and_built_to_last.__Whether_you_re_looking_for_more_storage__a_cleaner_lo_vz3rjs.mp4",
        title: "Sliding Wardrobe Tour",
        category: "Wardrobe Installation",
      },
      {
        type: "image",
        src:  "https://res.cloudinary.com/dojyiyy7m/image/upload/v1769021539/One_word__WOW._This_wardrobe_makeover_left_our_client_speechless_WEBP__1_ptk7of.jpg",
        title: "Final Reveal",
        category: "Wardrobe Installation",
      },
      {
        type: "video",
        src:  "https://res.cloudinary.com/dojyiyy7m/video/upload/v1769021513/We_delivered_this_with_love._Your_favorite_shows_deserves_a_stunning_backdrop_MP4_lombo4.mp4",
        title: "TV Feature Wall",
        category: "TV Unit Design",
      },
    ],
  },
  {
    title: "Living Motion Apartment",
    client: "Centum Real Estate",
    siteLocation: "Two Rivers Mall Residences, Limuru Road, Nairobi",
    coverImage: {
      url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200",
    },
    category: "Residential Interior",
    year: "2024",
    sortOrder: 1,
    resources: [
      {
        type: "image",
        src:  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200",
        title: "Living Area",
        category: "Residential",
      },
      {
        type: "image",
        src:  "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1200",
        title: "Master Suite",
        category: "Residential",
      },
    ],
  },
  {
    title: "Azure Heights Residence",
    client: "Private Client",
    siteLocation: "Palm Beach Estate, Nyali, Mombasa County",
    coverImage: {
      url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200",
    },
    category: "Luxury Residential",
    year: "2023",
    sortOrder: 2,
    resources: [
      {
        type: "image",
        src:  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200",
        title: "Open-Plan Living",
        category: "Residential",
      },
      {
        type: "image",
        src:  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200",
        title: "Master Bedroom",
        category: "Residential",
      },
    ],
  },
  {
    title: "Minimalist Kitchen Concept",
    client: "Fairview Developments Ltd",
    siteLocation: "Garden City Residences, Thika Road, Nairobi",
    coverImage: {
      url: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?q=80&w=1200",
    },
    category: "Kitchen Design",
    year: "2023",
    sortOrder: 3,
    resources: [
      {
        type: "image",
        src:  "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?q=80&w=1200",
        title: "Kitchen Layout",
        category: "Kitchen Design",
      },
    ],
  },
];

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-seed-secret");
  if (secret !== process.env.SEED_SECRET) {
    return NextResponse.json({ error: "Invalid seed secret" }, { status: 403 });
  }

  try {
    await connectDB();
    const results: string[] = [];

    // Seed super admin
    const existing = await User.findOne({ email: SUPER_ADMIN_EMAIL });
    if (!existing) {
      const hashed = await hashPassword(SUPER_ADMIN_PASSWORD);
      await User.create({
        name:     SUPER_ADMIN_NAME,
        email:    SUPER_ADMIN_EMAIL,
        password: hashed,
        role:     "superadmin",
      });
      results.push("Super admin created");
    } else if (existing.role !== "superadmin") {
      existing.role = "superadmin";
      await existing.save();
      results.push("Existing user promoted to superadmin");
    } else {
      results.push("Super admin already exists");
    }

    // Seed projects
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany(SEED_PROJECTS.map((p) => ({ ...p, published: true })));
      results.push(`${SEED_PROJECTS.length} projects seeded`);
    } else {
      results.push(`Projects already seeded (${projectCount} exist)`);
    }

    return NextResponse.json({ success: true, results });
  } catch (err) {
    console.error("POST /api/seed error:", err);
    return NextResponse.json({ error: "Seed failed" }, { status: 500 });
  }
}
