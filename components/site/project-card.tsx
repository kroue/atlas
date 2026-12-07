import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import type { Project } from "@/content/projects"
import { PlaceholderBadge } from "./bits"

export function ProjectCard({
  project,
  headingLevel = "h3",
  wide = false,
}: {
  project: Project
  headingLevel?: "h2" | "h3"
  /** Image and text side by side on large screens, for when a project is shown on its own. */
  wide?: boolean
}) {
  const Heading = headingLevel
  return (
    <article
      className={cn(
        "group card-base card-lift has-[a:focus-visible]:outline-navy-700 relative flex h-full flex-col overflow-hidden has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-3",
        wide && "lg:grid lg:grid-cols-12",
      )}
    >
      <div
        className={cn(
          "bg-soft relative aspect-[16/10] overflow-hidden",
          wide && "lg:col-span-7",
        )}
      >
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          sizes={
            wide
              ? "(min-width: 1200px) 700px, (min-width: 1024px) 58vw, 100vw"
              : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          }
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
      <div
        className={cn(
          "flex flex-1 flex-col p-6",
          wide && "lg:col-span-5 lg:justify-center lg:p-10",
        )}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-soft text-navy-900 rounded-md px-2 py-0.5 text-xs font-semibold">
            {project.category}
          </span>
          {project.sample ? (
            <PlaceholderBadge>Sample project</PlaceholderBadge>
          ) : null}
        </div>
        <Heading
          className={cn(
            "mt-3 text-lg leading-snug font-bold",
            wide && "lg:text-2xl",
          )}
        >
          {/* The link covers the whole card so the image and text are one target. */}
          <Link
            href={`/portfolio/${project.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </Heading>
        <p className="text-muted-ink mt-2 text-[15px]">{project.summary}</p>
        {wide ? (
          <>
            <p className="text-navy-900 mt-4 text-sm font-semibold">
              {project.client}
            </p>
            <span
              aria-hidden
              className="text-link mt-6 hidden font-semibold lg:inline"
            >
              Read the case study
            </span>
          </>
        ) : null}
      </div>
    </article>
  )
}
