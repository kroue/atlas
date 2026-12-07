/**
 * Annotated sample page of an interactive PDF. Letters A to D match the feature list beside it,
 * so the reader can see where each interactive element lives on a real page.
 */
function Marker({ letter, className }: { letter: string; className?: string }) {
  return (
    <span
      className={`text-navy-900 shadow-card absolute grid size-6 place-items-center rounded-md bg-amber-500 text-xs font-bold ${className ?? ""}`}
    >
      {letter}
    </span>
  )
}

export function PdfSamplePage() {
  return (
    <div
      role="img"
      aria-label="Sample interactive PDF page with section tabs, a linked contents list, link buttons and a fillable form, marked A to D"
      className="crop-marks relative mx-auto w-full max-w-[440px]"
    >
      <div
        aria-hidden
        className="shadow-lift relative flex flex-col rounded-md bg-white p-5 sm:aspect-[1/1.32] sm:p-7"
      >
        {/* A: section tabs */}
        <div className="border-line relative flex gap-1 border-b pb-2 text-[9px] font-semibold sm:text-[10px]">
          {["Contents", "About", "Services", "Projects", "Contact"].map(
            (t, i) => (
              <span
                key={t}
                className={
                  i === 2
                    ? "bg-navy-900 rounded px-1.5 py-1 text-white"
                    : "text-muted-ink px-1.5 py-1"
                }
              >
                {t}
              </span>
            ),
          )}
          <Marker letter="A" className="-top-3 -right-3" />
        </div>

        <p className="font-display text-navy-900 mt-5 text-lg font-bold sm:text-xl">
          Our services
        </p>
        <p className="text-muted-ink mt-1 text-[10px] leading-snug sm:text-[11px]">
          Select a service to jump to its page.
        </p>

        {/* B: linked contents */}
        <div className="relative mt-4 flex flex-col gap-1.5">
          {[
            ["Design and build", "p. 4"],
            ["Maintenance", "p. 6"],
            ["Project gallery", "p. 8"],
          ].map(([t, p]) => (
            <div
              key={t}
              className="border-line flex items-center justify-between border-b border-dashed pb-1.5 text-[10px] sm:text-[11px]"
            >
              <span className="text-navy-700 font-medium underline underline-offset-2">
                {t}
              </span>
              <span className="text-muted-ink">{p}</span>
            </div>
          ))}
          <Marker letter="B" className="top-0 -left-8" />
        </div>

        {/* C: buttons and links */}
        <div className="relative mt-5 flex flex-wrap gap-2">
          <span className="text-navy-900 rounded bg-amber-500 px-2.5 py-1 text-[10px] font-semibold">
            Visit website
          </span>
          <span className="border-navy-900 text-navy-900 rounded border px-2.5 py-1 text-[10px] font-semibold">
            Email us
          </span>
          <span className="border-navy-900 text-navy-900 rounded border px-2.5 py-1 text-[10px] font-semibold">
            Call now
          </span>
          <Marker letter="C" className="-top-3 -right-3" />
        </div>

        {/* D: fillable form */}
        <div className="border-line bg-soft relative mt-5 rounded border p-3">
          <p className="text-navy-900 text-[10px] font-semibold sm:text-[11px]">
            Request a callback
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <span className="border-input text-muted-ink h-5 rounded-sm border bg-white px-1.5 text-[9px] leading-5">
              Name
            </span>
            <span className="border-input text-muted-ink h-5 rounded-sm border bg-white px-1.5 text-[9px] leading-5">
              Phone
            </span>
          </div>
          <div className="text-muted-ink mt-2 flex items-center gap-1.5 text-[9px]">
            <span className="border-input size-3 rounded-[2px] border bg-white" />
            Call me this week
          </div>
          <Marker letter="D" className="-bottom-3 -left-3" />
        </div>

        <div className="text-muted-ink mt-8 flex justify-between text-[9px] sm:mt-auto">
          <span>Previous</span>
          <span>3 / 12</span>
          <span>Next</span>
        </div>
      </div>
    </div>
  )
}
