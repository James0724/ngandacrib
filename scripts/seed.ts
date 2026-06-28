/**
 * Seed script — run with:
 *   npx ts-node -r tsconfig-paths/register scripts/seed.ts
 *
 * Or via the HTTP seed route (recommended for deployment):
 *   curl -X POST http://localhost:3000/api/seed \
 *     -H "x-seed-secret: <SEED_SECRET>"
 */

// eslint-disable-next-line @typescript-eslint/no-require-imports
require("dotenv").config({ path: require("path").resolve(__dirname, "../.env.local") });

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) throw new Error("MONGODB_URI is not defined in .env.local");

/* ─── Minimal inline schemas (avoids import issues with Next.js aliases) ── */
const UserSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role:     { type: String, enum: ["superadmin", "admin", "customer"], default: "customer" },
}, { timestamps: true });

const ProjectResourceSchema = new mongoose.Schema({
  type:     { type: String, enum: ["image", "video"], required: true },
  src:      { type: String, required: true },
  publicId: String,
  title:    { type: String, required: true },
  category: { type: String, required: true },
}, { _id: false });

const ProjectSchema = new mongoose.Schema({
  title:        { type: String, required: true },
  client:       { type: String, required: true },
  siteLocation: { type: String, required: true },
  coverImage:   { url: { type: String, required: true }, publicId: String },
  category:     { type: String, required: true },
  year:         String,
  resources:    [ProjectResourceSchema],
  published:    { type: Boolean, default: true },
  sortOrder:    { type: Number, default: 0 },
}, { timestamps: true });

const UserModel    = mongoose.models.User    ?? mongoose.model("User",    UserSchema);
const ProjectModel = mongoose.models.Project ?? mongoose.model("Project", ProjectSchema);

const SUPER_ADMIN = {
  name:     "Nganda Admin",
  email:    "admin@ngandacrib.co.ke",
  password: "nganda@admin2024",
  role:     "superadmin" as const,
};

const PROJECTS = [
  {
    title:        "Rongai Residence 01",
    client:       "Mr Hillary — Home Owner",
    siteLocation: "Ongata Rongai, Kenya",
    coverImage:   { url: "https://res.cloudinary.com/dojyiyy7m/image/upload/v1769022913/wall_cover_photo.jpg" },
    category:     "TV Unit Design & Wardrobe Installation",
    year:         "2024",
    sortOrder:    0,
    resources: [
      { type: "image", src: "https://res.cloudinary.com/dojyiyy7m/image/upload/v1769021549/wardrobe_make_over.jpg",       title: "Wardrobe Makeover",    category: "Wardrobe Installation" },
      { type: "video", src: "https://res.cloudinary.com/dojyiyy7m/video/upload/v1769021564/Take_a_look_at_this_custom_sliding_wardrobe_we_just_completed___designed_for_style_and_built_to_last.__Whether_you_re_looking_for_more_storage__a_cleaner_lo_vz3rjs.mp4", title: "Sliding Wardrobe Tour", category: "Wardrobe Installation" },
      { type: "image", src: "https://res.cloudinary.com/dojyiyy7m/image/upload/v1769021539/One_word__WOW._This_wardrobe_makeover_left_our_client_speechless_WEBP__1_ptk7of.jpg", title: "Final Reveal", category: "Wardrobe Installation" },
      { type: "video", src: "https://res.cloudinary.com/dojyiyy7m/video/upload/v1769021513/We_delivered_this_with_love._Your_favorite_shows_deserves_a_stunning_backdrop_MP4_lombo4.mp4", title: "TV Feature Wall", category: "TV Unit Design" },
    ],
  },
  {
    title:        "Living Motion Apartment",
    client:       "Centum Real Estate",
    siteLocation: "Two Rivers Mall Residences, Limuru Road, Nairobi",
    coverImage:   { url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200" },
    category:     "Residential Interior",
    year:         "2024",
    sortOrder:    1,
    resources: [
      { type: "image", src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200", title: "Living Area",   category: "Residential" },
      { type: "image", src: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1200", title: "Master Suite", category: "Residential" },
    ],
  },
  {
    title:        "Azure Heights Residence",
    client:       "Private Client",
    siteLocation: "Palm Beach Estate, Nyali, Mombasa County",
    coverImage:   { url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200" },
    category:     "Luxury Residential",
    year:         "2023",
    sortOrder:    2,
    resources: [
      { type: "image", src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200", title: "Open-Plan Living", category: "Residential" },
      { type: "image", src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200", title: "Master Bedroom",   category: "Residential" },
    ],
  },
  {
    title:        "Minimalist Kitchen Concept",
    client:       "Fairview Developments Ltd",
    siteLocation: "Garden City Residences, Thika Road, Nairobi",
    coverImage:   { url: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?q=80&w=1200" },
    category:     "Kitchen Design",
    year:         "2023",
    sortOrder:    3,
    resources: [
      { type: "image", src: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?q=80&w=1200", title: "Kitchen Layout", category: "Kitchen Design" },
    ],
  },
];

async function seed() {
  console.log("🌱  Connecting to MongoDB…");
  await mongoose.connect(MONGODB_URI!);
  console.log("✅  Connected.\n");

  /* Super Admin */
  const existing = await UserModel.findOne({ email: SUPER_ADMIN.email });
  if (!existing) {
    const hashed = await bcrypt.hash(SUPER_ADMIN.password, 12);
    await UserModel.create({ ...SUPER_ADMIN, password: hashed });
    console.log("✅  Super admin created:", SUPER_ADMIN.email);
  } else if (existing.role !== "superadmin") {
    existing.role = "superadmin";
    await existing.save();
    console.log("✅  Existing user promoted to superadmin:", SUPER_ADMIN.email);
  } else {
    console.log("ℹ️   Super admin already exists.");
  }

  /* Projects */
  const count = await ProjectModel.countDocuments();
  if (count === 0) {
    await ProjectModel.insertMany(PROJECTS.map((p) => ({ ...p, published: true })));
    console.log(`✅  ${PROJECTS.length} projects seeded.`);
  } else {
    console.log(`ℹ️   Projects already seeded (${count} exist). Skipping.`);
  }

  await mongoose.disconnect();
  console.log("\n🌱  Seed complete.");
}

seed().catch((err) => {
  console.error("❌  Seed failed:", err);
  process.exit(1);
});
