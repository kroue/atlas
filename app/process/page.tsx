import { pageMeta } from "@/lib/seo"
import { processSteps } from "@/content/company"
import { CtaBand, PageHeader } from "@/components/site/bits"
import { Reveal } from "@/components/site/reveal"

export const metadata = pageMeta({
  title: "Our Process",
  description:
    "How Atlas Media Solutions runs a project: Discover, Plan, Build, Launch and Support. What happens at each step, what you receive and what we need from you.",
  path: "/process",
})

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        title="How we work"
        intro="Every project, from a landing page to a custom system, follows the same five steps. You always know what is happening, what you will receive and what we need from you."
      >
        <ol className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
          {processSteps.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="inline-flex min-h-11 items-center gap-2 text-white hover:text-amber-400"
              >
                <span className="text-amber-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.title}
              </a>
            </li>
          ))}
        </ol>
      </PageHeader>

      <section className="section bg-white">
        <ol className="container-site flex flex-col">
          {processSteps.map((step, i) => (
            <li
              key={step.id}
              id={step.id}
              className="border-line grid gap-6 border-t py-12 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-12 md:gap-8"
            >
              <Reveal className="md:col-span-4">
                <div className="flex items-center gap-4">
                  <span
                    className="font-display text-4xl font-extrabold text-amber-700 md:text-5xl"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <step.icon
                    className="text-navy-700 size-7"
                    aria-hidden
                    strokeWidth={1.75}
                  />
                </div>
                <h2 className="mt-4 text-3xl font-bold">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h2>
                <p className="text-muted-ink mt-3 text-lg">{step.summary}</p>
              </Reveal>
              <Reveal
                delay={0.05}
                className="grid gap-6 md:col-span-8 lg:grid-cols-2"
              >
                <div className="lg:col-span-2">
                  <h3 className="text-navy-900 text-sm font-semibold">
                    What happens
                  </h3>
                  <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 marker:text-amber-700">
                    {step.activities.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-soft rounded-xl p-5">
                  <h3 className="text-navy-900 text-sm font-semibold">
                    You receive
                  </h3>
                  <p className="mt-2 text-[15px]">{step.youGet}</p>
                </div>
                <div className="border-line rounded-xl border p-5">
                  <h3 className="text-navy-900 text-sm font-semibold">
                    Your part
                  </h3>
                  <p className="mt-2 text-[15px]">{step.yourPart}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand
        title="Ready for step one?"
        intro="Discovery starts with a free consultation. Tell us what you need and we will take it from there."
      />
    </>
  )
}
