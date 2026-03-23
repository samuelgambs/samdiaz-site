import type { MetadataRoute } from "next";
import { caseStudySlugs } from "@/lib/case-studies";
import { locales } from "@/lib/i18n";

const baseUrl = "https://samdiaz.com.br";
const serviceSlugs = [
  "python-backend-development",
  "tracking-attribution-data-infrastructure",
  "ai-automation-workflow-systems",
  "cloud-reliability-platform-engineering",
] as const;

const staticRouteSuffixes = ["", "/about", "/contact", "/projects", "/services"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const localizedStaticRoutes: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    staticRouteSuffixes.map((suffix) => ({
      url: `${baseUrl}/${locale}${suffix}`,
      lastModified: now,
      changeFrequency: suffix === "" ? "weekly" : "monthly",
      priority: suffix === "" ? 1 : 0.8,
    })),
  );

  const localizedServiceRoutes: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    serviceSlugs.map((slug) => ({
      url: `${baseUrl}/${locale}/services/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  );

  const localizedCaseStudyRoutes: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    caseStudySlugs.map((slug) => ({
      url: `${baseUrl}/${locale}/projects/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  );

  return [...localizedStaticRoutes, ...localizedServiceRoutes, ...localizedCaseStudyRoutes];
}
