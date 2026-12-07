import type { MetadataRoute } from "next"
import { site } from "@/content/site"
import { projects } from "@/content/projects"
import { posts } from "@/content/posts"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/services",
    "/portfolio",
    "/process",
    "/packages",
    "/about",
    "/blog",
    "/contact",
    "/privacy",
  ]
  return [
    ...pages.map((path) => ({
      url: `${site.url}${path}`,
      priority: path === "" ? 1 : 0.8,
    })),
    ...projects.map((p) => ({
      url: `${site.url}/portfolio/${p.slug}`,
      priority: 0.6,
    })),
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: p.date,
      priority: 0.5,
    })),
  ]
}
