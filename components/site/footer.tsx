import Link from "next/link"
import { site, samplePdf } from "@/content/site"
import { serviceGroups, services } from "@/content/services"
import { Wordmark } from "./wordmark"

const resources = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/process", label: "Our process" },
  { href: "/packages", label: "Packages" },
  { href: "/blog", label: "Insights" },
  { href: "/about", label: "About us" },
]

export function Footer() {
  return (
    <footer className="on-dark bg-navy-950 text-navy-300">
      <div className="container-site grid gap-12 pt-16 pb-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:pt-20">
        <div className="lg:col-span-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center"
            aria-label="Atlas Media Solutions, home"
          >
            <Wordmark tone="light" />
          </Link>
          <p className="mt-4 max-w-[36ch] text-[15px]">
            {site.tagline}. Based in {site.location}.
          </p>
          <ul
            className="mt-6 flex flex-wrap gap-x-5 gap-y-1"
            aria-label="Social media"
          >
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="inline-flex min-h-11 items-center text-[15px] text-white underline-offset-4 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterColumn title="Services" className="lg:col-span-3">
          {serviceGroups.map((g) => (
            <li key={g.id}>
              <FooterLink href={`/services#${g.id}`}>{g.title}</FooterLink>
            </li>
          ))}
          {[
            "website-development",
            "social-media-management",
            "interactive-pdfs",
          ].map((slug) => {
            const s = services.find((x) => x.slug === slug)!
            return (
              <li key={slug}>
                <FooterLink href={`/services#${slug}`}>{s.title}</FooterLink>
              </li>
            )
          })}
        </FooterColumn>

        <FooterColumn title="Resources" className="lg:col-span-2">
          {resources.map((r) => (
            <li key={r.href}>
              <FooterLink href={r.href}>{r.label}</FooterLink>
            </li>
          ))}
          <li>
            <a
              href={samplePdf.href}
              download
              className="inline-flex min-h-11 items-center text-[15px] hover:text-white"
            >
              {samplePdf.label}
            </a>
          </li>
        </FooterColumn>

        <FooterColumn title="Contact" className="lg:col-span-3">
          <li>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center text-[15px] hover:text-white"
            >
              {site.email}
            </a>
          </li>
          <li>
            <a
              href={site.phoneHref}
              className="inline-flex min-h-11 items-center text-[15px] hover:text-white"
            >
              {site.phoneDisplay}
            </a>
          </li>
          <li className="pt-2 text-[15px] leading-relaxed">
            <address className="not-italic">
              {site.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-2">{site.hours}</p>
          </li>
          <li className="pt-3">
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center font-semibold text-amber-500 hover:text-amber-400"
            >
              Send us a message
            </Link>
          </li>
        </FooterColumn>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 pb-24 text-sm sm:flex-row sm:justify-between sm:pb-6">
          <p>© {site.name}. All rights reserved.</p>
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <h2 className="font-display text-base font-semibold text-white">
        {title}
      </h2>
      <ul className="mt-3">{children}</ul>
    </div>
  )
}

function FooterLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center text-[15px] hover:text-white"
    >
      {children}
    </Link>
  )
}
