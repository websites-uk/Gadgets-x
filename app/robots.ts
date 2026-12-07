import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin/", "/api/"] },
    sitemap: "https://gadget-x-store-website-page1.vercel.app/sitemap.xml",
    host: "https://gadget-x-store-website-page1.vercel.app",
  };
}
