import { pageMeta } from "@/lib/seo"
import { site } from "@/content/site"
import { values } from "@/content/company"
import { CtaBand, PageHeader } from "@/components/site/bits"
import { Reveal } from "@/components/site/reveal"

export const metadata = pageMeta({
  title: "About Us",
  description:
    "Atlas Media Solutions is an IT and digital media company in Cagayan de Oro City, founded in 2025. Read our story, mission, vision and the values we work by.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Atlas"
        intro={`A small team in ${site.city} that builds software, websites and digital media for businesses and public offices.`}
      />

      {/* Story */}
      <section className="section bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-bold md:text-[2.5rem] md:leading-[1.15]">
              Our story
            </h2>
            <p className="text-muted-ink mt-3 font-semibold">
              Founded in {site.founded}, {site.city}
            </p>
          </div>
          <div className="flex max-w-[65ch] flex-col gap-5 text-lg lg:col-span-8">
            <p>
              Atlas Media Solutions was started in {site.founded} by three
              like-minded people who wanted to build technology properly for the
              businesses and offices around them. We kept seeing the same
              pattern: one supplier for a system, another for the website and
              someone else for social media and documents, with nobody looking
              at the whole picture.
            </p>
            <p>
              So we set up Atlas to be one team for all of it. Our first major
              project was a complete water billing system for South Wao Water
              System in Lanao del Sur: a console for the office and an app for
              meter readers that keeps working where there is no signal.
            </p>
            <p>
              Today we take on software, websites, digital media and interactive
              documents for clients in {site.city}, across Mindanao and online
              anywhere. We are a small team on purpose: the people you meet are
              the people who build your project.
            </p>
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="on-dark bg-navy-900 text-navy-200">
        <div className="container-site section grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <h2 className="text-sm font-semibold text-amber-500">Mission</h2>
            <p className="font-display mt-3 text-2xl leading-snug font-semibold text-white md:text-3xl">
              To build dependable software and clear, professional media for
              businesses and public offices, and to stay with our clients long
              after launch.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-sm font-semibold text-amber-500">Vision</h2>
            <p className="font-display mt-3 text-2xl leading-snug font-semibold text-white md:text-3xl">
              To be the technology partner that businesses and public offices in
              Mindanao trust first, known for systems that work and work that
              lasts.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-soft">
        <div className="container-site">
          <h2 className="text-3xl font-bold md:text-[2.5rem] md:leading-[1.15]">
            What we value
          </h2>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title}>
                <Reveal
                  delay={i * 0.05}
                  className="border-navy-900 border-t-2 pt-5"
                >
                  <h3 className="text-lg font-bold">{v.title}</h3>
                  <p className="text-muted-ink mt-2">{v.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Work with a team that answers the phone." />
    </>
  )
}
