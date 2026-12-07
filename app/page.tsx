import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Check } from "lucide-react"
import { site } from "@/content/site"
import { serviceGroups, servicesByGroup, services } from "@/content/services"
import { featuredProjects } from "@/content/projects"
import { testimonials, clientLogos } from "@/content/people"
import { strengths } from "@/content/company"
import { Button } from "@/components/ui/button"
import { HeroMockup } from "@/components/site/hero-mockup"
import { Reveal } from "@/components/site/reveal"
import { ProjectCard } from "@/components/site/project-card"
import {
  CtaBand,
  PlaceholderBadge,
  SectionHeading,
} from "@/components/site/bits"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

// Each fact is true from the business itself, not a performance claim.
const facts = [
  `${services.length} services across ${serviceGroups.length} disciplines`,
  "One team from discovery to support",
  "Written scope and quote before work starts",
  "First consultation free",
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="on-dark bg-navy-900 overflow-hidden">
        <div className="container-site grid items-center gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <h1 className="text-[2.5rem] leading-[1.1] font-extrabold text-white md:text-6xl md:leading-[1.05]">
              Websites, apps, content and interactive documents, from one team.
            </h1>
            <p className="text-navy-200 mt-6 max-w-[52ch] text-lg md:text-xl md:leading-relaxed">
              We build the software your operations run on and the media your
              customers see, for small and mid-sized businesses and corporate
              teams.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/contact">Get a Free Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline-light">
                <Link href="/portfolio">View Our Work</Link>
              </Button>
            </div>
          </div>
          <div className="px-3 sm:px-6 lg:col-span-6 lg:px-0 lg:pl-6">
            <HeroMockup />
          </div>
        </div>
      </section>

      {/* Fact strip */}
      <section
        aria-label="At a glance"
        className="border-line border-b bg-white"
      >
        <ul className="container-site grid grid-cols-1 gap-x-8 gap-y-3 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <li
              key={f}
              className="text-navy-900 flex items-start gap-2.5 text-[15px] font-medium"
            >
              <Check
                className="mt-1 size-4 shrink-0 text-amber-700"
                aria-hidden
              />
              {f}
            </li>
          ))}
        </ul>
        {clientLogos.length > 0 ? (
          <div className="container-site border-line border-t py-8">
            <p className="text-muted-ink text-sm font-semibold">
              Clients we work with
            </p>
            <ul className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-6">
              {clientLogos.map((logo) => (
                <li key={logo.name}>
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={140}
                    height={40}
                    className="h-8 w-auto opacity-80 grayscale"
                  />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {/* Services overview */}
      <section className="section bg-white">
        <div className="container-site">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              title="Three disciplines under one roof"
              intro="Most businesses hire a developer, a designer and a marketer separately, then spend time keeping them aligned. We bring all three together."
            />
            <Link
              href="/services"
              className="text-link inline-flex min-h-11 shrink-0 items-center font-semibold"
            >
              See every service in detail
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {serviceGroups.map((group, i) => (
              <Reveal key={group.id} delay={i * 0.06}>
                <div className="card-base card-lift flex h-full flex-col p-6 md:p-8">
                  <h3 className="text-xl font-bold">{group.title}</h3>
                  <p className="text-muted-ink mt-2 text-[15px]">
                    {group.summary}
                  </p>
                  <ul className="border-line mt-6 flex flex-col gap-1 border-t pt-4">
                    {servicesByGroup(group.id).map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services#${s.slug}`}
                          className="group hover:text-navy-900 flex min-h-11 items-start gap-3 rounded-md py-2"
                        >
                          <s.icon
                            className="text-navy-700 mt-0.5 size-5 shrink-0"
                            aria-hidden
                            strokeWidth={1.75}
                          />
                          <span>
                            <span className="text-navy-900 block text-[15px] font-semibold group-hover:underline">
                              {s.title}
                            </span>
                            <span className="text-muted-ink block text-sm">
                              {s.summary}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Atlas */}
      <section className="section bg-soft">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              title="Why businesses choose Atlas"
              intro="We work like an in-house team you do not have to hire: close to your business, clear about cost and around after launch."
            />
            <PlaceholderBadge className="mt-6">
              Confirm these promises before launch
            </PlaceholderBadge>
          </Reveal>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {strengths.map((s, i) => (
              <Reveal
                key={s.title}
                delay={i * 0.05}
                className="border-navy-900 border-t-2 pt-5"
              >
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="text-muted-ink mt-2">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="section bg-white">
        <div className="container-site">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              title="Recent work"
              intro="A selection of software, websites and content we have delivered for clients."
            />
            <Link
              href="/portfolio"
              className="text-link inline-flex min-h-11 shrink-0 items-center font-semibold"
            >
              Browse the full portfolio
            </Link>
          </Reveal>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={i * 0.06} className="h-full">
                  <ProjectCard project={p} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-soft">
        <div className="container-site">
          <Reveal>
            <SectionHeading title="What clients say" />
          </Reveal>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <li key={i}>
                <Reveal delay={i * 0.06} className="h-full">
                  <figure className="card-base flex h-full flex-col p-6 md:p-8">
                    {t.sample ? (
                      <PlaceholderBadge className="self-start">
                        Sample testimonial
                      </PlaceholderBadge>
                    ) : null}
                    <blockquote className="text-body mt-4 flex-1 text-[17px] leading-relaxed">
                      <p>&ldquo;{t.quote}&rdquo;</p>
                    </blockquote>
                    <figcaption className="border-line mt-6 border-t pt-4">
                      <span className="text-navy-900 block font-semibold">
                        {t.name}
                      </span>
                      <span className="text-muted-ink block text-sm">
                        {t.role}, {t.company}
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Have a project in mind? Let's talk it through."
        intro={`Book a free consultation with our team in ${site.location}. Bring a rough idea or a full brief, and we will suggest a practical way forward and a clear quote.`}
      />
    </>
  )
}
