import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Check } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { getProject, projects } from "@/content/projects"
import { getService } from "@/content/services"
import { Button } from "@/components/ui/button"
import { CtaBand, PlaceholderBadge } from "@/components/site/bits"
import { ProjectCard } from "@/components/site/project-card"

// The whole page depends on the slug, so there is no shared shell worth streaming; render per link instead.
export const instant = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return pageMeta({
    title: project.title,
    description: `${project.summary} Case study by Atlas Media Solutions.`,
    path: `/portfolio/${project.slug}`,
    type: "article",
  })
}

export default async function ProjectPage({
  params,
}: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3)

  return (
    <>
      <section className="on-dark bg-navy-900 text-navy-200">
        <div className="container-site py-14 md:py-20">
          <Link
            href="/portfolio"
            className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-amber-500 hover:text-amber-400"
          >
            <ArrowLeft className="size-4" aria-hidden />
            All projects
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs font-semibold text-white">
              {project.category}
            </span>
            {project.sample ? (
              <PlaceholderBadge>
                Sample project: replace with a real case study
              </PlaceholderBadge>
            ) : null}
          </div>
          <h1 className="mt-4 max-w-[24ch] text-4xl font-bold text-white md:text-5xl md:leading-[1.1]">
            {project.title}
          </h1>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="text-navy-300 text-sm">Client</dt>
              <dd className="mt-1 flex items-center gap-3 font-semibold text-white">
                {project.logo ? (
                  <Image
                    src={project.logo}
                    alt=""
                    width={48}
                    height={48}
                    className="size-12 shrink-0 rounded-full bg-white"
                  />
                ) : null}
                {project.client}
              </dd>
            </div>
            <div>
              <dt className="text-navy-300 text-sm">Industry</dt>
              <dd className="mt-1 font-semibold text-white">
                {project.industry}
              </dd>
            </div>
            <div>
              <dt className="text-navy-300 text-sm">Services</dt>
              <dd className="mt-1 font-semibold text-white">
                {project.services
                  .map((s) => getService(s)?.title ?? s)
                  .join(", ")}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="crop-marks">
              <div className="border-line bg-soft relative aspect-[16/10] overflow-hidden rounded-xl border">
                <Image
                  src={project.cover}
                  alt={project.coverAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 680px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-10 lg:col-span-5">
            <div>
              <h2 className="text-2xl font-bold">The challenge</h2>
              <p className="mt-3">{project.challenge}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">What we built</h2>
              <ul className="mt-3 flex flex-col gap-2">
                {project.built.map((b) => (
                  <li key={b} className="flex gap-2.5">
                    <Check
                      className="mt-1.5 size-4 shrink-0 text-amber-700"
                      aria-hidden
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-soft rounded-xl border-t-4 border-amber-500 p-6">
              <h2 className="text-2xl font-bold">The result</h2>
              <p className="mt-3">{project.result}</p>
            </div>
            <Button asChild size="lg" className="self-start">
              <Link href={`/contact?service=${project.services[0]}`}>
                Request a Quote for similar work
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section bg-soft">
          <div className="container-site">
            <h2 className="text-3xl font-bold">More projects</h2>
            <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CtaBand />
    </>
  )
}
