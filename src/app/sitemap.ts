import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { pages, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...pages.map(({ href }) => href), ...projects.map(({ slug }) => `/projeler/${slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
