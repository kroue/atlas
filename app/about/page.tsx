import Image from "next/image"
import { pageMeta } from "@/lib/seo"
import { site } from "@/content/site"
import { team } from "@/content/people"
import { values } from "@/content/company"
import { CtaBand, PageHeader, PlaceholderBadge } from "@/components/site/bits"
import { Reveal } from "@/components/site/reveal"

export const metadata = pageMeta({
  title: "About Us",
  description:
    "Atlas Media Solutions is an IT and digital media company. Meet the team, and read our story, mission, vision and the values we work by.",
  path: "/about",
})

const initials = (name: string) =>
  name
    .replace(/[[\]]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("")

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Atlas"
        intro="We are a team of developers, designers and marketers who help businesses look professional online and run more smoothly behind the scenes."
      />

      {/* Story */}
      <section className="section bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-bold md:text-[2.5rem] md:leading-[1.15]">
              Our story
            </h2>
            <PlaceholderBadge className="mt-4">
              Replace with your real story
            </PlaceholderBadge>
          </div>
          <div className="flex max-w-[65ch] flex-col gap-5 text-lg lg:col-span-8">
            <p>
              Atlas Media Solutions started with a simple observation: the
              businesses around us in {site.location} were hiring one company
              for their website, another for social media and a freelancer for
              their company profile, and none of them were talking to each
              other.
            </p>
            <p>
              The result was a website that said one thing, social posts that
              said another and a PDF profile that looked like it belonged to a
              different company. Owners spent their time coordinating suppliers
              instead of running their business.
            </p>
            <p>
              We set up Atlas to be the one team behind all of it: the software
              and systems that run operations, the media that brings in
              customers and the documents that close deals. Today we work with
              small businesses, growing companies and corporate teams that want
              technology and media handled properly, by people they can call.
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
              To give growing businesses the software, media and documents of a
              large company, delivered by one team they can trust.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-sm font-semibold text-amber-500">Vision</h2>
            <p className="font-display mt-3 text-2xl leading-snug font-semibold text-white md:text-3xl">
              A business community where good technology and clear communication
              are available to every company, not only the biggest.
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

      {/* Team */}
      <section className="section bg-white">
        <div className="container-site">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-bold md:text-[2.5rem] md:leading-[1.15]">
              The team
            </h2>
            {team.some((m) => m.sample) ? (
              <PlaceholderBadge>
                Add real names, roles and photos
              </PlaceholderBadge>
            ) : null}
          </div>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <li key={i}>
                <Reveal delay={i * 0.05} className="card-base overflow-hidden">
                  <div className="bg-soft relative aspect-[4/5]">
                    {m.photo ? (
                      <Image
                        src={m.photo}
                        alt={`Portrait of ${m.name}`}
                        fill
                        sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    ) : (
                      <div
                        className="absolute inset-0 grid place-items-center"
                        aria-hidden
                      >
                        <span className="font-display bg-navy-900 grid size-24 place-items-center rounded-xl text-3xl font-bold text-white">
                          {initials(m.name) || "A"}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold">{m.name}</h3>
                    <p className="text-muted-ink text-[15px]">{m.role}</p>
                  </div>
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
