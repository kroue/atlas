/**
 * Company details used across the site, footer, contact page, metadata and JSON-LD.
 * Empty values (email, Messenger, social links, map) hide the parts of the site that use them.
 */

// Without a custom domain, Vercel's own production address is used; locally it is localhost.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined

export const site = {
  name: "Atlas Media Solutions",
  shortName: "Atlas",
  tagline: "Technology and media, built to scale your business",
  description:
    "Atlas Media Solutions is an IT and digital media company in Cagayan de Oro City, Philippines. We build software, websites, mobile apps, social media content and interactive PDFs.",
  url: process.env.NEXT_PUBLIC_SITE_URL || vercelUrl || "http://localhost:3000",
  founded: 2025,
  location: "Cagayan de Oro City, Philippines",
  city: "Cagayan de Oro City",
  region: "Misamis Oriental",
  country: "PH",
  // Leave empty until there is a business inbox; email links are hidden while it is empty.
  email: "",
  phoneDisplay: "+63 995 645 0415",
  phoneHref: "tel:+639956450415",
  hours: "Monday to Friday, 8:00 AM to 5:00 PM (PHT)",
  // The address Google Maps should show. The map appears once this is set.
  mapQuery: "",
  // International format, digits only.
  whatsappNumber: "639956450415",
  // e.g. https://m.me/yourpage. The Messenger button appears once this is set.
  messengerUrl: "",
  // Profile links, e.g. { label: "Facebook", href: "https://www.facebook.com/yourpage" }.
  social: [] as { label: string; href: string }[],
}

export const whatsappHref = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/process", label: "Process" },
  { href: "/packages", label: "Packages" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Insights" },
] as const

export const samplePdf = {
  href: "/downloads/atlas-sample-interactive-pdf.pdf",
  label: "Sample interactive PDF",
  size: "PDF, 4 pages",
}
