import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const pages = ["", "/projetos", "/sobre", "/servicos", "/contato"].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const projectPages = projects.map((p) => ({
    url: `${base}/projetos/${p.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.7,
    ...(p.photos.length > 0 && { images: p.photos.map((ph) => `${base}${ph.src}`) }),
  }));
  return [...pages, ...projectPages];
}
