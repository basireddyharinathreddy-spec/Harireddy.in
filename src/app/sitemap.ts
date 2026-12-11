import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.seo.siteUrl;
  const staticRoutes = [
    "",
    "/about",
    "/colleges",
    "/courses",
    "/compare",
    "/admissions",
    "/services",
    "/our-approach",
    "/student-support",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const collegeRoutes = Array.from({ length: 10 }, (_, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    return `/colleges/college-${num}`;
  });

  return [...staticRoutes, ...collegeRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
