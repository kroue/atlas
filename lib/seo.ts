import type { Metadata } from "next"
import { site } from "@/content/site"

/** Per-page metadata. Page-level openGraph replaces the layout's, so the shared fields are repeated here. */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
}: {
  title: string
  description: string
  path: string
  type?: "website" | "article"
}): Metadata {
  const fullTitle = `${title} | ${site.name}`
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: site.name,
  }
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      type,
      locale: "en",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  }
}
