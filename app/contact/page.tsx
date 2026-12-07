import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { site } from "@/content/site"
import { PageHeader } from "@/components/site/bits"
import { ContactForm } from "@/components/site/contact-form"

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Contact Atlas Media Solutions for a free consultation or a quote on software, websites, apps, digital media or interactive PDFs.",
  path: "/contact",
})

export default function ContactPage() {
  const mapSrc = site.mapQuery
    ? `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`
    : ""

  return (
    <>
      <PageHeader
        title="Contact us"
        intro="Tell us what you need and we will reply within one working day. The first consultation is free, and there is no obligation."
      />

      <section className="section bg-soft">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside
            className="flex flex-col gap-8 lg:col-span-5"
            aria-label="Contact details"
          >
            <div className="card-base p-6 sm:p-8">
              <h2 className="text-xl font-bold">Reach us directly</h2>
              <ul className="mt-5 flex flex-col gap-4">
                <li className="flex gap-3">
                  <Mail
                    className="text-navy-700 mt-1 size-5 shrink-0"
                    aria-hidden
                  />
                  <div>
                    <p className="text-muted-ink text-sm">Email</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-link inline-flex min-h-11 items-center font-semibold"
                    >
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Phone
                    className="text-navy-700 mt-1 size-5 shrink-0"
                    aria-hidden
                  />
                  <div>
                    <p className="text-muted-ink text-sm">Phone</p>
                    <a
                      href={site.phoneHref}
                      className="text-link inline-flex min-h-11 items-center font-semibold"
                    >
                      {site.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <MapPin
                    className="text-navy-700 mt-1 size-5 shrink-0"
                    aria-hidden
                  />
                  <div>
                    <p className="text-muted-ink text-sm">Office</p>
                    <address className="not-italic">
                      {site.address.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Clock
                    className="text-navy-700 mt-1 size-5 shrink-0"
                    aria-hidden
                  />
                  <div>
                    <p className="text-muted-ink text-sm">Hours</p>
                    <p>{site.hours}</p>
                  </div>
                </li>
              </ul>
              <div className="border-line mt-6 border-t pt-5">
                <p className="text-muted-ink text-sm">Follow us</p>
                <ul className="mt-1 flex flex-wrap gap-x-5">
                  {site.social.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link inline-flex min-h-11 items-center font-semibold"
                      >
                        {s.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card-base overflow-hidden">
              {mapSrc ? (
                <iframe
                  src={mapSrc}
                  title={`Map showing the ${site.name} office`}
                  className="aspect-[4/3] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="grid aspect-[4/3] place-items-center bg-white p-8 text-center">
                  <div>
                    <MapPin
                      className="text-navy-700 mx-auto size-8"
                      aria-hidden
                    />
                    <p className="text-navy-900 mt-3 font-semibold">
                      Map placeholder
                    </p>
                    <p className="text-muted-ink mt-1 text-sm">
                      Set <code className="bg-soft rounded px-1">mapQuery</code>{" "}
                      in content/site.ts to your office address and the map
                      appears here.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
