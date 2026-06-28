import type { ImageLoaderProps } from "next/image";

/**
 * Custom Next.js image loader.
 *
 * Routes each image source through the most appropriate CDN, bypassing the
 * Next.js built-in optimizer (which runs on the VPS and adds CPU latency).
 *
 * ┌─────────────────┬──────────────────────────────────────────────────────┐
 * │ Source          │ Strategy                                             │
 * ├─────────────────┼──────────────────────────────────────────────────────┤
 * │ Cloudinary      │ Cloudinary CDN — f_auto, q_auto, w_{width}, c_limit │
 * │ Unsplash        │ Imgix (Unsplash CDN) — auto format, exact width      │
 * │ Local /assets   │ Next.js /_next/image optimizer (VPS)                 │
 * └─────────────────┴──────────────────────────────────────────────────────┘
 *
 * c_limit = only downscale, never upscale a small image.
 * f_auto  = Cloudinary picks the best format (avif → webp → jpeg).
 * q_auto  = Cloudinary picks quality based on content complexity.
 */
export default function imageLoader({ src, width, quality }: ImageLoaderProps): string {
  // ── Cloudinary ─────────────────────────────────────────────────────────────
  // All product and project images are uploaded to Cloudinary.
  // We inject transformation parameters directly after /upload/ so Cloudinary's
  // CDN serves correctly sized, auto-formatted images — zero VPS processing.
  if (src.includes("res.cloudinary.com")) {
    if (!src || width <= 0) return src; // Edge-case guard

    // Use index-based slicing (not .replace) so a URL that somehow contains
    // multiple "/upload/" segments is handled correctly.
    const marker = "/upload/";
    const idx = src.indexOf(marker);
    if (idx === -1) return src; // Not a standard Cloudinary delivery URL — pass through

    const before = src.slice(0, idx + marker.length);
    const after  = src.slice(idx + marker.length);

    // Prevent double-injection: if our signature is already present, return as-is.
    if (after.startsWith("f_auto,q_")) return src;

    const q = quality ?? "auto";
    // c_limit  = downscale only, never upscale a small image
    // f_auto   = Cloudinary picks avif → webp → jpeg based on browser Accept header
    // q_auto   = Cloudinary picks quality based on image complexity
    return `${before}f_auto,q_${q},w_${width},c_limit/${after}`;
  }

  // ── Unsplash (Imgix CDN) ───────────────────────────────────────────────────
  // Unsplash uses Imgix under the hood.  We override any hardcoded ?w / ?q
  // params in the source URL with the width Next.js actually needs, letting
  // Imgix serve the exact breakpoint from its edge network.
  if (src.includes("unsplash.com")) {
    try {
      const url = new URL(src);
      url.searchParams.set("w", String(width));
      url.searchParams.set("q", String(quality ?? 75));
      url.searchParams.set("auto", "format"); // avif/webp auto-selection
      url.searchParams.set("fit", "crop");
      return url.toString();
    } catch {
      return src;
    }
  }

  // ── Local static files ─────────────────────────────────────────────────────
  // PageHeroSection uses /assets/images/*.jpg served from the public directory.
  // Route through Next.js built-in optimizer so they get converted to webp/avif.
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality ?? 75}`;
}
