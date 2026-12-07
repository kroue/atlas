/**
 * Layered illustration of the three things Atlas makes: a website, a dashboard and a social post.
 * Built in markup (not an image) so it stays sharp, light and on-palette.
 * The bar heights are illustrative and carry no data claim.
 */
const bars = [
  { day: "Mon", h: 46 },
  { day: "Tue", h: 62 },
  { day: "Wed", h: 54 },
  { day: "Thu", h: 78 },
  { day: "Fri", h: 92 },
  { day: "Sat", h: 70 },
  { day: "Sun", h: 38 },
]

export function HeroMockup() {
  return (
    <div
      role="img"
      aria-label="Illustration of a business website, a weekly orders dashboard and a social media post"
      className="crop-marks relative mx-auto aspect-[5/4] w-full max-w-[560px]"
    >
      <div aria-hidden className="absolute inset-0">
        {/* Website */}
        <div className="shadow-lift absolute top-0 right-0 h-[82%] w-[86%] overflow-hidden rounded-xl bg-white">
          <div className="border-line bg-soft flex items-center gap-1.5 border-b px-3 py-2">
            <span className="bg-line size-2 rounded-full" />
            <span className="bg-line size-2 rounded-full" />
            <span className="bg-line size-2 rounded-full" />
            <span className="text-muted-ink ml-2 truncate rounded bg-white px-2 py-0.5 text-[10px]">
              yourbusiness.com
            </span>
          </div>
          <div className="p-4 sm:p-5">
            <div className="text-muted-ink flex items-center justify-between text-[9px] sm:text-[10px]">
              <span className="font-display text-navy-900 font-bold">
                Your Business
              </span>
              <span className="hidden gap-3 sm:flex">
                <span>Services</span>
                <span>About</span>
                <span>Contact</span>
              </span>
            </div>
            <div className="max-w-[55%]">
              <p className="font-display text-navy-900 mt-4 text-base leading-tight font-bold sm:mt-5 sm:text-xl">
                Book your next appointment online
              </p>
              <p className="text-muted-ink mt-2 text-[10px] leading-snug sm:text-[11px]">
                Choose a service, pick a time and get a reminder the day before.
              </p>
              <span className="text-navy-900 mt-3 inline-block rounded-md bg-amber-500 px-2.5 py-1 text-[10px] font-semibold">
                Book now
              </span>
            </div>
          </div>
        </div>

        {/* Dashboard */}
        <div className="bg-navy-900 shadow-lift absolute bottom-0 left-0 w-[54%] rounded-xl p-3 sm:p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-semibold text-white sm:text-xs">
              Weekly orders
            </span>
            <span className="text-navy-300 text-[9px] sm:text-[10px]">
              This week
            </span>
          </div>
          <div className="mt-3 flex h-20 gap-1.5 sm:h-24">
            {bars.map((b) => (
              <div
                key={b.day}
                className="flex flex-1 flex-col items-center gap-1"
              >
                <div className="relative w-full flex-1">
                  <div
                    className={`absolute inset-x-0 bottom-0 rounded-sm ${b.day === "Fri" ? "bg-amber-500" : "bg-navy-700"}`}
                    style={{ height: `${b.h}%` }}
                  />
                </div>
                <span className="text-navy-300 text-[8px] sm:text-[9px]">
                  {b.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Social post */}
        <div className="shadow-lift absolute right-[4%] bottom-[2%] w-[36%] overflow-hidden rounded-xl bg-white">
          <div className="flex items-center gap-2 px-3 py-2">
            <span className="bg-navy-900 grid size-5 place-items-center rounded-full text-[8px] font-bold text-white sm:size-6">
              YB
            </span>
            <span className="text-navy-900 text-[9px] font-semibold sm:text-[10px]">
              @yourbrand
            </span>
          </div>
          <div className="bg-navy-800 grid aspect-square place-items-center p-3">
            <p className="font-display text-center text-sm leading-tight font-bold text-white sm:text-base">
              New menu
              <span className="block text-amber-500">this Friday</span>
            </p>
          </div>
          <p className="text-muted-ink px-3 py-2 text-[9px] leading-snug sm:text-[10px]">
            Reserve a table from the link in our bio.
          </p>
        </div>
      </div>
    </div>
  )
}
