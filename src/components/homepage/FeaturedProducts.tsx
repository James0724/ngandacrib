/**
 * Server Component — fetches featured products directly from MongoDB and
 * passes them to FeaturedProductsClient for rendering and interactivity.
 * Renders nothing if there are no featured products.
 */
import { getProducts } from "@/lib/data";
import { FeaturedProductsClient } from "./FeaturedProductsClient";

export default async function FeaturedProducts() {
  const products = await getProducts({ featured: true, limit: 6 });

  if (products.length === 0) return null;

  return <FeaturedProductsClient products={products} />;
}
