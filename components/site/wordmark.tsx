import { cn } from "@/lib/utils"

/** The "A" mark: an A whose amber crossbar runs past both legs like a horizon line. Same geometry as app/icon.svg. */
export function LogoMark({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light"
  className?: string
}) {
  const tile = tone === "dark" ? "#0b1f3a" : "#ffffff"
  const letter = tone === "dark" ? "#ffffff" : "#0b1f3a"
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn("shrink-0", className)}>
      <rect width="48" height="48" rx="11" fill={tile} />
      <path d="M24 9 L39 39 H32.2 L24 22.6 L15.8 39 H9 Z" fill={letter} />
      <rect x="7" y="29.5" width="34" height="3.5" fill="#f5a524" />
    </svg>
  )
}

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
        "font-display inline-flex items-center gap-2.5 text-lg leading-none tracking-tight whitespace-nowrap",
        tone === "dark" ? "text-navy-900" : "text-white",
        className,
      )}
    >
      <LogoMark tone={tone} className="size-8" />
      <span className="inline-flex items-baseline gap-1.5">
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
    </span>
  )
}
