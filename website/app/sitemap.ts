import type { MetadataRoute } from "next";
import { CONTACT } from "@/lib/site";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || CONTACT.siteUrl).replace(/\/$/, "");

/** Public routes only. The admin workspace is never listed. */
const ROUTES: Array<{ path: string; priority: number }> = [
  { path: "", priority: 1 },
  { path: "/foundation", priority: 0.9 },
  { path: "/undertakings", priority: 0.9 },
  { path: "/pilot", priority: 0.8 },
  { path: "/get-involved", priority: 0.8 },
  { path: "/give", priority: 0.8 },
  { path: "/volunteer", priority: 0.7 },
  { path: "/partner", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route.priority,
  }));
}
