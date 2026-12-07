"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/content/projects"
import { ProjectCard } from "./project-card"

type Filter = "All" | ProjectCategory

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All")
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter)
  const used = projectCategories.filter((c) =>
    projects.some((p) => p.category === c),
  )
  const filters: Filter[] = ["All", ...used]

  // Filters only help once there is more than one kind of work to choose from.
  if (used.length < 2) {
    return (
      <ul className="grid gap-8">
        {projects.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} headingLevel="h2" wide />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {filters.map((f) => {
          const active = f === filter
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={cn(
                "min-h-11 rounded-lg border px-4 text-sm font-semibold transition-colors",
                active
                  ? "border-navy-900 bg-navy-900 text-white"
                  : "border-line text-navy-900 hover:border-navy-900 bg-white",
              )}
            >
              {f}
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>

      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} headingLevel="h2" />
          </li>
        ))}
      </ul>
    </div>
  )
}
