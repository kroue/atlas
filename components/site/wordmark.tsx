import { cn } from "@/lib/utils"

/** PLACEHOLDER: text wordmark until the real logo is supplied. Swap this for an <Image> of the logo. */
export function Wordmark({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light"
  className?: string
}) {
  return (
    <span
      className={cn(
        "font-display inline-flex items-baseline gap-1.5 text-lg leading-none tracking-tight whitespace-nowrap",
        tone === "dark" ? "text-navy-900" : "text-white",
        className,
      )}
    >
      <span
        aria-hidden
        className="mb-0.5 inline-block size-2 shrink-0 self-end bg-amber-500"
      />
      <span className="font-extrabold">Atlas</span>
      <span
        className={cn(
          "font-medium",
          tone === "dark" ? "text-muted-ink" : "text-navy-200",
        )}
      >
        Media Solutions
      </span>
    </span>
  )
}
