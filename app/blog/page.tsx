import Link from "next/link"
import { pageMeta } from "@/lib/seo"
import { posts } from "@/content/posts"
import { CtaBand, PageHeader, PlaceholderBadge } from "@/components/site/bits"
import { formatDate } from "@/lib/format"

export const metadata = pageMeta({
  title: "Insights",
  description:
    "Practical articles from Atlas Media Solutions on websites, software, social media and interactive documents for growing businesses.",
  path: "/blog",
})

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <PageHeader
        title="Insights"
        intro="Short, practical articles on choosing, building and getting results from websites, software, content and documents."
      />

      <section className="section bg-white">
        <div className="container-site">
          {sorted.length === 0 ? (
            <div className="border-input bg-soft rounded-xl border border-dashed p-10 text-center">
              <p className="font-display text-navy-900 text-lg font-semibold">
                No articles yet
              </p>
              <p className="text-muted-ink mt-2">
                The first articles are on their way. Check back soon.
              </p>
            </div>
          ) : (
            <ul className="flex flex-col">
              {sorted.map((post) => (
                <li
                  key={post.slug}
                  className="border-line border-t py-10 first:border-t-0 first:pt-0"
                >
                  <article className="group relative grid gap-4 md:grid-cols-12 md:gap-8">
                    <div className="text-muted-ink flex flex-wrap items-center gap-x-3 gap-y-2 text-sm md:col-span-3 md:flex-col md:items-start">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span>{post.topic}</span>
                      {post.sample ? (
                        <PlaceholderBadge>Sample post</PlaceholderBadge>
                      ) : null}
                    </div>
                    <div className="md:col-span-9">
                      <h2 className="text-2xl font-bold group-hover:underline md:text-3xl">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="after:absolute after:inset-0"
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p className="text-muted-ink mt-3 max-w-[65ch]">
                        {post.excerpt}
                      </p>
                      <p className="mt-4 text-sm font-semibold text-amber-700">
                        Read article{" "}
                        <span className="text-muted-ink">
                          · {post.readingMinutes} min
                        </span>
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
