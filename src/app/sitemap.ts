import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, ...projects.map(({ slug }) => ({ url: `${site.url}/projeler/${slug}` }))];
}
