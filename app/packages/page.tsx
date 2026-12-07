import Link from "next/link"
import { Check } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { packages } from "@/content/company"
import { Button } from "@/components/ui/button"
import { CtaBand, PageHeader } from "@/components/site/bits"
import { Reveal } from "@/components/site/reveal"

export const metadata = pageMeta({
  title: "Packages",
  description:
    "Starter, Business and Custom packages from Atlas Media Solutions. See what each covers and request a fixed, written quote for your project.",
  path: "/packages",
})

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        title="Packages"
        intro="Three starting points, each adjusted to your business. We do not publish fixed prices because scope varies widely. Every quote is written and fixed before work starts."
      />

      <section className="section bg-white">
        <ul className="container-site flex flex-col gap-6">
          {packages.map((tier, i) => (
            <li key={tier.id} id={tier.id}>
              <Reveal delay={i * 0.05}>
                <article
                  aria-labelledby={`${tier.id}-title`}
                  className="card-base grid gap-8 p-6 md:p-8 lg:grid-cols-12"
                >
                  <div className="flex flex-col gap-4 lg:col-span-4">
                    <h2 id={`${tier.id}-title`} className="text-3xl font-bold">
                      {tier.name}
                    </h2>
                    <p className="text-muted-ink">{tier.goodFor}</p>
                    <Button asChild className="mt-auto self-start">
                      <Link href={`/contact?service=${tier.quoteService}`}>
                        Request a Quote
                      </Link>
                    </Button>
                  </div>
                  <div className="lg:border-line lg:col-span-4 lg:border-l lg:pl-8">
                    <h3 className="text-navy-900 text-sm font-semibold">
                      Typical scope
                    </h3>
                    <ul className="mt-3 flex flex-col gap-2">
                      {tier.scope.map((s) => (
                        <li key={s} className="flex gap-2.5 text-[15px]">
                          <Check
                            className="mt-1 size-4 shrink-0 text-amber-700"
                            aria-hidden
                          />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:border-line lg:col-span-4 lg:border-l lg:pl-8">
                    <h3 className="text-navy-900 text-sm font-semibold">
                      Always included
                    </h3>
                    <ul className="mt-3 flex flex-col gap-2">
                      {tier.includes.map((s) => (
                        <li key={s} className="flex gap-2.5 text-[15px]">
                          <Check
                            className="mt-1 size-4 shrink-0 text-amber-700"
                            aria-hidden
                          />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="section bg-soft">
        <div className="container-site">
          <div className="max-w-[65ch]">
            <h2 className="text-3xl font-bold">How quoting works</h2>
            <ol className="marker:text-navy-900 mt-6 flex list-decimal flex-col gap-3 pl-5 marker:font-semibold">
              <li>
                Tell us what you need through the contact form or a free
                consultation call.
              </li>
              <li>
                We send a written scope with the deliverables, timeline and a
                fixed price.
              </li>
              <li>
                You approve it, and we start. Any change after that is quoted
                before we do it.
              </li>
            </ol>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
