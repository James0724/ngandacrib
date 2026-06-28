/**
 * Shared plain-object types used across Server and Client Components.
 *
 * These are NOT Mongoose documents — they are serialisable value objects that
 * can safely cross the Server → Client boundary as React props or JSON.
 */

// ── Product ──────────────────────────────────────────────────────────────────

export interface ProductImage {
  url: string;
  publicId: string;
  isCover: boolean;
}

export interface ProductProperty {
  key: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  /** URL of the cover image */
  img: string;
  description: string;
  images: ProductImage[];
  properties: ProductProperty[];
  quantity: number;
  inStock: boolean;
  featured: boolean;
}

// ── Project ──────────────────────────────────────────────────────────────────

export interface ProjectResource {
  type: "image" | "video";
  src: string;
  title: string;
  category: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  siteLocation: string;
  coverImage: { url: string };
  category: string;
  year?: string;
  resources: ProjectResource[];
}

// ── Review ───────────────────────────────────────────────────────────────────

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}
