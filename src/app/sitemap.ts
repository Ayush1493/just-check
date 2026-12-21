import type { MetadataRoute } from "next";
import { services } from "@/lib/content/services";
import { industries } from "@/lib/content/industries";
import { getCaseStudies, getPosts } from "@/lib/data";
import { absoluteUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, cases] = await Promise.all([getPosts(), getCaseStudies()]);
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/about", 0.7),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page("/industries", 0.8),
    ...industries.map((i) => page(`/industries/${i.slug}`, 0.8)),
    page("/work", 0.7, "weekly"),
    ...cases.map((c) => ({ ...page(`/work/${c.slug}`, 0.6), lastModified: c.created_at })),
    page("/blog", 0.7, "weekly"),
    ...posts.map((p) => ({ ...page(`/blog/${p.slug}`, 0.6), lastModified: p.updated_at })),
    page("/contact", 0.8),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
