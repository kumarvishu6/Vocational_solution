import type { MetadataRoute } from "next";
import { services } from "@/data/vc";
import { siteUrl } from "@/lib/site-url";

const pages = ["", "/about", "/services", "/team", "/fees", "/book", "/contact", "/locations", "/resources", "/podcast", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p}`, priority: p === "" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${siteUrl}/services/${s.slug}`, priority: 0.9 })),
  ];
}
