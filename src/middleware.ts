import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Redirect www.ngandacrib.co.ke → ngandacrib.co.ke (301 permanent).
 *
 * Fixes the "URL Canonicalization" SEO warning — both variants must resolve
 * to the same URL. Without this redirect, Google may index both separately
 * and split link-equity between them.
 *
 * Note: this runs in the Next.js Edge runtime before any page is rendered.
 * Traefik passes the original Host header through, so we can inspect it here.
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";

  if (host.startsWith("www.")) {
    const canonical = new URL(request.url);
    canonical.host = host.replace(/^www\./, "");
    canonical.protocol = "https:";

    return NextResponse.redirect(canonical.toString(), {
      status: 301, // permanent — search engines update their index
    });
  }

  return NextResponse.next();
}

export const config = {
  // Run on all routes except Next.js internals and static files
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|ico|webp|avif)).*)"],
};
