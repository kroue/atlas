/**
 * Portfolio projects. Add a project by adding an object here: the grid, filters,
 * case study page and sitemap all read from this list. Covers live in
 * /public/images/portfolio (16:10 works best). Filters appear once projects span two or more categories.
 */

export const projectCategories = [
  "Software",
  "Websites",
  "Microsites",
  "Social Media",
  "Branding",
  "Interactive PDFs",
] as const

export type ProjectCategory = (typeof projectCategories)[number]

export type Project = {
  slug: string
  title: string
  category: ProjectCategory
  client: string
  industry: string
  summary: string
  challenge: string
  built: string[]
  result: string
  services: string[]
  cover: string
  coverAlt: string
  /** Client logo in /public/images/clients, shown on the case study. */
  logo?: string
  featured?: boolean
  sample: boolean
}

export const projects: Project[] = [
  {
    slug: "meedo-water-billing-system",
    title: "Water billing system for South Wao Water System",
    category: "Software",
    client: "South Wao Water System (MEEDO), Wao, Lanao del Sur",
    industry: "Water utility, local government",
    summary:
      "An office console and a meter reader app that run billing, collections and field readings in one system.",
    challenge:
      "The water office needed one system for concessionaire accounts, monthly meter readings, bills and payments. Meter readers work in areas with weak or no signal, so readings, bill computation and receipts had to work on the phone without a connection. The office's own rules had to be built in too: staff entries need an admin's approval, receipt numbers come from the treasury's official receipt booklets, and existing records had to move over from spreadsheets.",
    built: [
      "Admin console for concessionaires, connections, billing, collections and reports, installable on office PCs",
      "Android app for meter readers that records readings and computes each bill offline",
      "Receipts printed on the spot with a portable Bluetooth printer",
      "Automatic sync of field readings to the office once the phone is back online",
      "Approval queue for staff payments and new connections, with an audit log of every action",
      "Spreadsheet import that moves existing accounts and billing history into the system",
    ],
    result:
      "Meter reading, billing and collections now run in one system, from the reader's phone to the office counter. Every staff action is approved and logged, and bills, receipts and reports all come from the same records.",
    services: ["business-systems", "mobile-apps", "web-apps-dashboards"],
    cover: "/images/portfolio/meedo-cover.svg",
    coverAlt:
      "Illustration of the MEEDO admin console billing page beside the meter reading app on a phone",
    logo: "/images/clients/south-wao-water-system.png",
    featured: true,
    sample: false,
  },
]

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug)
export const featuredProjects = projects.filter((p) => p.featured)
