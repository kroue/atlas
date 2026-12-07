import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
}

const shortcuts = [
  { href: "/services", label: "Services", body: "What we build and produce" },
  { href: "/portfolio", label: "Portfolio", body: "Projects and case studies" },
  { href: "/blog", label: "Insights", body: "Practical articles" },
  { href: "/contact", label: "Contact", body: "Talk to our team" },
]

export default function NotFound() {
  return (
    <section className="on-dark bg-navy-900 text-navy-200">
      <div className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <p className="font-display text-sm font-semibold text-amber-500">
            Error 404
          </p>
          <h1 className="mt-3 text-4xl font-extrabold text-white md:text-5xl">
            This page is off the map.
          </h1>
          <p className="mt-5 max-w-[50ch] text-lg">
            The link may be old, or the page may have moved. Head back to the
            homepage or pick one of the sections below.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/">Back to the homepage</Link>
            </Button>
            <Button asChild size="lg" variant="outline-light">
              <Link href="/contact">Report a broken link</Link>
            </Button>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-6 lg:self-center">
          {shortcuts.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="flex min-h-11 flex-col rounded-xl border border-white/15 p-5 transition-colors hover:border-amber-500"
              >
                <span className="font-display font-semibold text-white">
                  {s.label}
                </span>
                <span className="text-[15px]">{s.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
