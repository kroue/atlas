/** Formats an ISO date (YYYY-MM-DD) as "18 November 2026". UTC avoids off-by-one days across time zones. */
export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`))
