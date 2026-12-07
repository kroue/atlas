import Image from "next/image"
import Link from "next/link"
import type { Project } from "@/content/projects"
import { PlaceholderBadge } from "./bits"

export function ProjectCard({
  project,
  headingLevel = "h3",
}: {
  project: Project
  headingLevel?: "h2" | "h3"
}) {
  const Heading = headingLevel
  return (
    <article className="group card-base card-lift has-[a:focus-visible]:outline-navy-700 relative flex h-full flex-col overflow-hidden has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-3">
      <div className="bg-soft relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
        />
        <div
          aria-hidden
          className="bg-navy-900/80 absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100"
        >
          <span className="rounded-lg border border-white/60 px-4 py-2 text-sm font-semibold text-white">
            View case study
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-soft text-navy-900 rounded-md px-2 py-0.5 text-xs font-semibold">
            {project.category}
          </span>
          {project.sample ? (
            <PlaceholderBadge>Sample project</PlaceholderBadge>
          ) : null}
        </div>
        <Heading className="mt-3 text-lg leading-snug font-bold">
          {/* The link covers the whole card so the image and text are one target. */}
          <Link
            href={`/portfolio/${project.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </Heading>
        <p className="text-muted-ink mt-2 text-[15px]">{project.summary}</p>
      </div>
    </article>
  )
}
