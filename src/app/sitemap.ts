import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { getPublishedColleges } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.seo.siteUrl.replace(/\/$/, "");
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
    "/techverse",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const colleges = await getPublishedColleges();
  const collegeRoutes = colleges
    .filter((c) => c.verification_status !== "Awaiting Verification")
    .map((c) => `/colleges/${c.slug}`);

  return [...staticRoutes, ...collegeRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
