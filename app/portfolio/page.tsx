import { Download } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { projects } from "@/content/projects"
import { samplePdf } from "@/content/site"
import { Button } from "@/components/ui/button"
import { CtaBand, PageHeader } from "@/components/site/bits"
import { PortfolioGrid } from "@/components/site/portfolio-grid"

export const metadata = pageMeta({
  title: "Portfolio",
  description:
    "Software, websites, microsites, social media, branding and interactive PDF projects by Atlas Media Solutions, with the challenge, what we built and the result.",
  path: "/portfolio",
})

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        title="Portfolio"
        intro="Each project shows who it was for, the problem they had, what we built and what changed. Filter by the kind of work you are interested in."
      />

      <section className="section bg-white">
        <div className="container-site">
          <PortfolioGrid projects={projects} />
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-site grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-bold md:text-[2.5rem] md:leading-[1.15]">
              Try an interactive PDF yourself
            </h2>
            <p className="text-muted-ink mt-4 max-w-[60ch] text-lg">
              Download our sample to click through a linked contents page,
              navigation tabs, link buttons and a form you can fill in. It opens
              in any PDF reader, including the one in your browser.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Button asChild size="lg">
              <a href={samplePdf.href} download>
                <Download aria-hidden />
                Download sample PDF
              </a>
            </Button>
            <p className="text-muted-ink mt-2 text-sm">{samplePdf.size}</p>
          </div>
        </div>
      </section>

      <CtaBand title="Want results like these for your business?" />
    </>
  )
}
