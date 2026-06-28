import type { ImageLoader } from "next/image";

/**
 * CDN-aware image loader — use as the `loader` prop on any <Image> component
 * that sources from Cloudinary or Unsplash.
 *
 * ┌─────────────────┬──────────────────────────────────────────────────────┐
 * │ Source          │ Strategy                                             │
 * ├─────────────────┼──────────────────────────────────────────────────────┤
 * │ Cloudinary      │ Direct CDN — f_auto, q_auto, w_{width}, c_limit     │
 * │ Unsplash        │ Imgix CDN  — auto format, exact width per breakpoint │
 * │ Local /assets   │ Next.js /_next/image (VPS) — kept for local files    │
 * └─────────────────┴──────────────────────────────────────────────────────┘
 *
 * WHY not loaderFile in next.config.ts:
 *   The global loaderFile is silently ignored in some Next.js 15 setups,
 *   causing fallback to the default /_next/image proxy which then tries to
 *   fetch Unsplash/Cloudinary images through the VPS — causing timeouts.
 *   Per-component `loader` prop is always reliable.
 *
 * Usage:
 *   import { cdnLoader } from "@/lib/imageLoader";
 *   <Image loader={cdnLoader} src={cloudinaryUrl} ... />
 */
export const cdnLoader: ImageLoader = ({ src, width, quality }) => {
  // ── Cloudinary ─────────────────────────────────────────────────────────────
  if (src.includes("res.cloudinary.com")) {
    if (!src || width <= 0) return src;
    const marker = "/upload/";
    const idx = src.indexOf(marker);
    if (idx === -1) return src; // Not a standard delivery URL — pass through
    const before = src.slice(0, idx + marker.length);
    const after  = src.slice(idx + marker.length);
    // Guard against double-injection (e.g. if URL was already transformed)
    if (after.startsWith("f_auto,q_")) return src;
    const q = quality ?? "auto";
    return `${before}f_auto,q_${q},w_${width},c_limit/${after}`;
  }

  // ── Unsplash / Imgix ───────────────────────────────────────────────────────
  if (src.includes("unsplash.com")) {
    try {
      const url = new URL(src);
      // Override any hardcoded ?w / ?q params in the source URL
      url.searchParams.set("w",    String(width));
      url.searchParams.set("q",    String(quality ?? 75));
      url.searchParams.set("auto", "format"); // Imgix picks avif/webp/jpeg
      url.searchParams.set("fit",  "crop");
      return url.toString();
    } catch {
      return src;
    }
  }

  // ── Local static files (/assets/...) ───────────────────────────────────────
  // Route through Next.js built-in optimizer so they get webp/avif conversion.
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality ?? 75}`;
};
