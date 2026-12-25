import type { MetadataRoute } from "next";
import { CONTACT } from "@/lib/site";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || CONTACT.siteUrl).replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // The admin workspace and the form APIs are private; keep crawlers out.
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
