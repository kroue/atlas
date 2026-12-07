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
  const filters: Filter[] = ["All", ...projectCategories]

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

      {visible.length > 0 ? (
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="border-input bg-soft mt-10 rounded-xl border border-dashed p-10 text-center">
          <p className="font-display text-navy-900 text-lg font-semibold">
            No {filter} projects yet
          </p>
          <p className="text-muted-ink mt-2">
            We are preparing case studies for this category.{" "}
            <button
              type="button"
              className="text-link font-semibold"
              onClick={() => setFilter("All")}
            >
              Show all projects
            </button>
          </p>
        </div>
      )}
    </div>
  )
}
