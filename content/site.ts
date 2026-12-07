/**
 * Company details used across the site, footer, contact page, metadata and JSON-LD.
 * Every value marked PLACEHOLDER must be replaced before launch (see PLACEHOLDERS.md).
 */
export const site = {
  name: "Atlas Media Solutions",
  shortName: "Atlas",
  // PLACEHOLDER: confirm or replace the tagline.
  tagline: "Technology and media, built to scale your business",
  description:
    "Atlas Media Solutions builds software, websites, mobile apps, social media content and interactive PDFs for small and mid-sized businesses and corporate teams.",
  // PLACEHOLDER: set NEXT_PUBLIC_SITE_URL in your environment to your real domain.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  // PLACEHOLDER: real city and country.
  location: "[City, Country]",
  // PLACEHOLDER: real contact details.
  email: "hello@example.com",
  phoneDisplay: "+00 000 000 0000",
  phoneHref: "tel:+000000000000",
  address: ["[Street address]", "[City, Postcode]", "[Country]"],
  hours: "Monday to Friday, 9:00 to 18:00",
  // PLACEHOLDER: the address Google Maps should show. Leave empty to show the map notice instead.
  mapQuery: "",
  // PLACEHOLDER: WhatsApp number in international format, digits only (country code first).
  whatsappNumber: "000000000000",
  // PLACEHOLDER: your Messenger link, e.g. https://m.me/yourpage. Leave empty to hide it.
  messengerUrl: "",
  // PLACEHOLDER: your real profile URLs. Remove any network you do not use.
  social: [
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
} as const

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
