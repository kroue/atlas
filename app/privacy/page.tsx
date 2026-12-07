import { pageMeta } from "@/lib/seo"
import { site, whatsappHref } from "@/content/site"
import { PageHeader } from "@/components/site/bits"

export const metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How Atlas Media Solutions collects, uses and protects personal information, in line with the Philippine Data Privacy Act of 2012.",
  path: "/privacy",
})

const updated = "8 December 2026"

// Drafted for Republic Act No. 10173. Have it reviewed by a Philippine lawyer before relying on it.
const sections: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        {site.name} (&ldquo;Atlas&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is
        an IT and digital media company based in {site.location}. We decide how
        the personal information described here is used, and we are responsible
        for it under Republic Act No. 10173, the Data Privacy Act of 2012, and
        its implementing rules.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>We only collect what we need to answer you and do our work:</p>
        <ul>
          <li>
            <strong>Enquiries.</strong> When you use our contact form you give
            us your name, email address and message, and you may add your phone
            number, company, the service you need and a budget range.
          </li>
          <li>
            <strong>Messages and calls.</strong> When you call us or message us
            on WhatsApp, we receive your number, name as shown in the app and
            what you send.
          </li>
          <li>
            <strong>Client work.</strong> When you become a client, we keep
            contact details, project files, agreements, invoices and payment
            records.
          </li>
          <li>
            <strong>Technical data.</strong> Like most websites, our hosting
            provider records basic data such as your IP address, browser type
            and the pages requested, to deliver and protect the site. We may
            also measure visits with privacy-friendly analytics that do not use
            cookies or identify you.
          </li>
        </ul>
        <p>
          We do not ask for sensitive personal information through this website,
          and we ask that you do not send it in an enquiry.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it, and why we are allowed to",
    body: (
      <ul>
        <li>
          To reply to your enquiry and prepare a proposal or quote, because you
          asked us to and these are steps before a possible contract.
        </li>
        <li>
          To carry out a project or support agreement, because it is needed to
          perform our contract with you.
        </li>
        <li>
          To keep accounting and tax records, because the law requires it.
        </li>
        <li>
          To keep the website secure, for example by limiting repeated form
          submissions from one connection, because we have a legitimate interest
          in preventing abuse.
        </li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>
          We do not sell or rent personal information, and we do not use it for
          advertising. We share it only with service providers that help us run
          the business, under agreements or terms that require them to protect
          it:
        </p>
        <ul>
          <li>our website hosting provider;</li>
          <li>
            our email delivery provider, for messages sent through the form;
          </li>
          <li>
            WhatsApp, operated by Meta, when you choose to contact us there;
          </li>
          <li>
            government agencies or courts, only when the law requires us to.
          </li>
        </ul>
        <p>
          Some of these providers store data outside the Philippines. We remain
          accountable for your information when it is processed abroad and only
          use providers with appropriate security measures.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <ul>
        <li>
          Enquiries that do not become a project: up to two years from our last
          contact, then deleted.
        </li>
        <li>
          Client records: for the length of the engagement and afterwards for as
          long as tax, accounting or contract rules require.
        </li>
        <li>
          Technical logs: kept by our hosting provider for a short period.
        </li>
      </ul>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <p>
        We use reasonable organizational, physical and technical measures to
        protect personal information, including encrypted connections (HTTPS),
        access limited to the people who need it, and accounts protected by
        strong passwords and two-step sign-in where available. If a breach
        happens that is likely to harm you, we will notify you and the National
        Privacy Commission as the law requires.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the Data Privacy Act you have the right to:</p>
        <ul>
          <li>be informed about how your information is used;</li>
          <li>access the information we hold about you;</li>
          <li>have inaccurate information corrected;</li>
          <li>object to processing, or withdraw consent you gave;</li>
          <li>have your information blocked or deleted;</li>
          <li>receive a copy in a commonly used electronic format;</li>
          <li>
            claim damages if you are harmed by misuse of your information;
          </li>
          <li>
            file a complaint with the National Privacy Commission at{" "}
            <a
              href="https://privacy.gov.ph"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link font-medium"
            >
              privacy.gov.ph
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </li>
        </ul>
        <p>
          To use any of these rights, contact us as shown below. We may ask you
          to confirm your identity first, and we will respond within a
          reasonable time.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        This website does not use advertising or tracking cookies. If we add any
        in future, we will update this policy and ask for your consent where
        required.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact our Data Protection Officer",
    body: (
      <>
        <p>
          For privacy questions or requests, contact our Data Protection
          Officer:
        </p>
        <ul>
          <li>
            Phone:{" "}
            <a href={site.phoneHref} className="text-link font-medium">
              {site.phoneDisplay}
            </a>
          </li>
          <li>
            WhatsApp:{" "}
            <a
              href={whatsappHref("Hello Atlas, I have a privacy request.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link font-medium"
            >
              send us a message
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          {site.email ? (
            <li>
              Email:{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-link font-medium"
              >
                {site.email}
              </a>
            </li>
          ) : null}
          <li>Location: {site.location}</li>
        </ul>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We will update this page when our practices change and show the date of
        the latest version at the top.
      </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy policy"
        intro={`How we collect, use and protect your personal information. Last updated ${updated}.`}
      />
      <section className="section bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
          <nav aria-label="On this page" className="lg:col-span-4">
            <h2 className="text-navy-900 text-base font-semibold">
              On this page
            </h2>
            <ol className="mt-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-muted-ink hover:text-navy-900 inline-flex min-h-11 items-center text-[15px]"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="flex max-w-[68ch] flex-col gap-12 lg:col-span-8">
            {sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
                <h2 id={`${s.id}-title`} className="text-2xl font-bold">
                  {s.title}
                </h2>
                <div className="mt-4 flex flex-col gap-4 [&_li]:pl-1 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
