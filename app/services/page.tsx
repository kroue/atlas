import Link from "next/link"
import {
  Check,
  Download,
  FileCheck2,
  Link2,
  ListTree,
  SquareMousePointer,
  TextCursorInput,
} from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { site, samplePdf } from "@/content/site"
import {
  serviceGroups,
  servicesByGroup,
  services,
  type Service,
} from "@/content/services"
import { Button } from "@/components/ui/button"
import { CtaBand, JsonLd, PageHeader } from "@/components/site/bits"
import { PdfSamplePage } from "@/components/site/pdf-sample-page"

export const metadata = pageMeta({
  title: "Services",
  description:
    "Custom software, websites, mobile apps, social media, branding, SEO, paid ads and interactive PDFs. See what each Atlas Media Solutions service includes.",
  path: "/services",
})

const pdfFeatures = [
  {
    letter: "A",
    icon: ListTree,
    title: "Navigation",
    body: "Section tabs and previous or next buttons on every page, so readers never scroll back to the start.",
  },
  {
    letter: "B",
    icon: Link2,
    title: "Linked contents and bookmarks",
    body: "Every line in the contents page jumps to its section, and the same structure appears in the reader's bookmarks panel.",
  },
  {
    letter: "C",
    icon: SquareMousePointer,
    title: "Buttons and embedded links",
    body: "One-click links to your website, email, phone, WhatsApp, videos and online galleries.",
  },
  {
    letter: "D",
    icon: TextCursorInput,
    title: "Fillable forms",
    body: "Text fields, checkboxes and dropdowns that readers complete on screen, save and send back to you.",
  },
]

const servicesLd = {
  "@context": "https://schema.org",
  "@graph": services.map((s) => ({
    "@type": "Service",
    name: s.title,
    description: s.description,
    serviceType: serviceGroups.find((g) => g.id === s.group)?.title,
    url: `${site.url}/services#${s.slug}`,
    provider: { "@type": "Organization", name: site.name, url: site.url },
  })),
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        intro="Everything we build and produce, grouped by discipline. Each service lists what is included, and every quote is written and fixed before work begins."
      >
        <nav aria-label="Service groups" className="mt-10 flex flex-wrap gap-3">
          {serviceGroups.map((g) => (
            <Button key={g.id} asChild variant="outline-light">
              <a href={`#${g.id}`}>{g.title}</a>
            </Button>
          ))}
        </nav>
      </PageHeader>

      {serviceGroups.map((group, gi) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-title`}
          className={gi % 2 === 1 ? "section bg-soft" : "section bg-white"}
        >
          <div className="container-site">
            <div className="max-w-[65ch]">
              <h2
                id={`${group.id}-title`}
                className="text-3xl font-bold md:text-[2.5rem] md:leading-[1.15]"
              >
                {group.title}
              </h2>
              <p className="text-muted-ink mt-4 text-lg">{group.summary}</p>
            </div>

            <div className="mt-12 flex flex-col gap-6">
              {servicesByGroup(group.id).map((service) =>
                service.slug === "interactive-pdfs" ? (
                  <InteractivePdfDetail key={service.slug} service={service} />
                ) : (
                  <ServiceRow key={service.slug} service={service} />
                ),
              )}
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        title="Not sure which service you need?"
        intro="Describe the problem instead. We will recommend the smallest set of services that solves it, and tell you if you do not need us."
      />
      <JsonLd data={servicesLd} />
    </>
  )
}

function QuoteButton({ slug }: { slug: string }) {
  return (
    <Button asChild variant="outline" className="self-start">
      <Link href={`/contact?service=${slug}`}>Request a Quote</Link>
    </Button>
  )
}

function ServiceRow({ service }: { service: Service }) {
  return (
    <article
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className="card-base grid grid-cols-1 gap-6 p-6 md:grid-cols-12 md:gap-8 md:p-8"
    >
      <div className="flex flex-col gap-4 md:col-span-5">
        <service.icon
          className="text-navy-700 size-7"
          aria-hidden
          strokeWidth={1.75}
        />
        <h3
          id={`${service.slug}-title`}
          className="text-xl font-bold md:text-2xl"
        >
          {service.title}
        </h3>
        <p className="text-muted-ink">{service.description}</p>
        <QuoteButton slug={service.slug} />
      </div>
      <div className="md:border-line md:col-span-7 md:border-l md:pl-8">
        <h4 className="text-navy-900 text-sm font-semibold">
          What&apos;s included
        </h4>
        <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {service.included.map((item) => (
            <li key={item} className="flex gap-2.5 text-[15px]">
              <Check
                className="mt-1 size-4 shrink-0 text-amber-700"
                aria-hidden
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

/** Interactive PDFs gets a larger, darker block: it is the service clients understand least from a title alone. */
function InteractivePdfDetail({ service }: { service: Service }) {
  return (
    <article
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className="on-dark bg-navy-900 text-navy-200 overflow-hidden rounded-xl"
    >
      <div className="grid grid-cols-1 gap-12 p-6 md:p-10 lg:grid-cols-12 lg:gap-10 lg:p-12">
        <div className="lg:col-span-7">
          <service.icon
            className="size-7 text-amber-500"
            aria-hidden
            strokeWidth={1.75}
          />
          <h3
            id={`${service.slug}-title`}
            className="mt-4 text-2xl font-bold text-white md:text-3xl"
          >
            {service.title}
          </h3>
          <p className="mt-4 max-w-[60ch] text-lg">{service.description}</p>

          <h4 className="mt-10 text-sm font-semibold text-white">
            Interactive features
          </h4>
          <ul className="mt-4 grid gap-6 sm:grid-cols-2">
            {pdfFeatures.map((f) => (
              <li key={f.title} className="flex gap-3">
                <span
                  aria-hidden
                  className="text-navy-900 grid size-6 shrink-0 place-items-center rounded-md bg-amber-500 text-xs font-bold"
                >
                  {f.letter}
                </span>
                <div>
                  <p className="flex items-center gap-2 font-semibold text-white">
                    <span className="sr-only">Marker {f.letter}: </span>
                    {f.title}
                  </p>
                  <p className="mt-1 text-[15px]">{f.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <h4 className="mt-10 text-sm font-semibold text-white">
            Also included
          </h4>
          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {service.included.map((item) => (
              <li key={item} className="flex gap-2.5 text-[15px]">
                <FileCheck2
                  className="mt-1 size-4 shrink-0 text-amber-500"
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href={`/contact?service=${service.slug}`}>
                Request a Quote
              </Link>
            </Button>
            <Button asChild variant="outline-light">
              <a href={samplePdf.href} download>
                <Download aria-hidden />
                Download sample PDF
              </a>
            </Button>
          </div>
        </div>
        <div className="flex items-center px-4 lg:col-span-5 lg:px-2">
          <PdfSamplePage />
        </div>
      </div>
    </article>
  )
}
