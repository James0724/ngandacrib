import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/", "/auth/", "/account/"],
      },
    ],
    sitemap: "https://ngandacrib.co.ke/sitemap.xml",
    host:    "https://ngandacrib.co.ke",
  };
}
