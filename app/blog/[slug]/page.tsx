import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { formatDate } from "@/lib/format"
import { getPost, posts } from "@/content/posts"
import { site } from "@/content/site"
import { CtaBand, JsonLd, PlaceholderBadge } from "@/components/site/bits"

// The whole page depends on the slug, so there is no shared shell worth streaming; render per link instead.
export const instant = false

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return pageMeta({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
  })
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  }

  return (
    <>
      <article>
        <header className="on-dark bg-navy-900 text-navy-200">
          <div className="container-site py-14 md:py-20">
            <Link
              href="/blog"
              className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-amber-500 hover:text-amber-400"
            >
              <ArrowLeft className="size-4" aria-hidden />
              All insights
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <span>{post.topic}</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{post.readingMinutes} min read</span>
              {post.sample ? (
                <PlaceholderBadge>Sample post</PlaceholderBadge>
              ) : null}
            </div>
            <h1 className="mt-4 max-w-[26ch] text-4xl font-bold text-white md:text-5xl md:leading-[1.1]">
              {post.title}
            </h1>
            <p className="mt-6 max-w-[60ch] text-lg">By {post.author}</p>
          </div>
        </header>

        <div className="section bg-white">
          <div className="container-site">
            <div className="mx-auto flex max-w-[65ch] flex-col gap-5 text-lg">
              {post.body.map((block, i) => {
                if (block.type === "h2")
                  return (
                    <h2 key={i} className="mt-6 text-2xl font-bold md:text-3xl">
                      {block.text}
                    </h2>
                  )
                if (block.type === "ul")
                  return (
                    <ul
                      key={i}
                      className="flex list-disc flex-col gap-2 pl-6 marker:text-amber-700"
                    >
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )
                return <p key={i}>{block.text}</p>
              })}
            </div>
          </div>
        </div>
      </article>

      <CtaBand title="Want help putting this into practice?" />
      <JsonLd data={articleLd} />
    </>
  )
}
