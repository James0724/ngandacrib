export const PRODUCT_CATEGORIES = [
  "Ceilings",
  "Wall Paneling",
  "Lighting",
  "Hardware",
  "Furniture",
  "Flooring",
  "Decor",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];
