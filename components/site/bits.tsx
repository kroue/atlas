import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/** Visible marker on any content that is not real yet. */
export function PlaceholderBadge({
  children = "Placeholder",
  className,
}: {
  children?: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-amber-700/30 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700",
        className,
      )}
    >
      {children}
    </span>
  )
}

export function SectionHeading({
  title,
  intro,
  as: Tag = "h2",
  tone = "dark",
  className,
  id,
}: {
  title: string
  intro?: React.ReactNode
  as?: "h1" | "h2"
  tone?: "dark" | "light"
  className?: string
  id?: string
}) {
  return (
    <div className={cn("max-w-[65ch]", className)}>
      <Tag
        id={id}
        className={cn(
          "font-bold",
          Tag === "h1"
            ? "text-4xl md:text-5xl"
            : "text-3xl md:text-[2.5rem] md:leading-[1.15]",
          tone === "light" && "text-white",
        )}
      >
        {title}
      </Tag>
      {intro ? (
        <p
          className={cn(
            "mt-4 text-lg",
            tone === "light" ? "text-navy-200" : "text-muted-ink",
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  )
}

/** Navy page header used by every inner page, so the brand color opens each page. */
export function PageHeader({
  title,
  intro,
  children,
}: {
  title: string
  intro: string
  children?: React.ReactNode
}) {
  return (
    <section className="on-dark bg-navy-900 text-navy-200">
      <div className="container-site py-16 md:py-24">
        <SectionHeading as="h1" title={title} intro={intro} tone="light" />
        {children}
      </div>
    </section>
  )
}

export function CtaBand({
  title = "Tell us what you need. We will reply within one working day.",
  intro = "The first consultation is free. Bring a rough idea, a brief or a problem you want solved, and we will suggest a practical way forward.",
}: {
  title?: string
  intro?: string
}) {
  return (
    <section className="on-dark bg-navy-900">
      <div className="container-site section grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 className="text-3xl font-bold text-white md:text-[2.5rem] md:leading-[1.15]">
            {title}
          </h2>
          <p className="text-navy-200 mt-4 max-w-[60ch] text-lg">{intro}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
          <Button asChild size="lg">
            <Link href="/contact">Get a Free Consultation</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

/** JSON-LD script. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
