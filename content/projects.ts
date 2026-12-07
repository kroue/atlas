/**
 * Portfolio projects. Add a project by adding an object here: the grid, filters,
 * case study page and sitemap all read from this list.
 *
 * PLACEHOLDER: every project below is a sample written to show the format.
 * Replace with real case studies, set `sample: false`, and swap `cover` for a real
 * screenshot in /public/images/portfolio (any size, 16:10 works best).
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
  featured?: boolean
  sample: boolean
}

export const projects: Project[] = [
  {
    slug: "multi-branch-inventory-system",
    title: "Inventory and POS system for a multi-branch retailer",
    category: "Software",
    client: "[Client name]",
    industry: "Retail",
    summary: "One system for stock, sales and transfers across every branch.",
    challenge:
      "Each branch tracked stock in its own spreadsheet, so head office only saw the real numbers at month end and transfers between branches were arranged by phone.",
    built: [
      "Web-based inventory system with live stock per branch",
      "Point of sale screens for counter staff",
      "Branch-to-branch transfer requests with approval",
      "Daily sales and low-stock reports by email",
    ],
    result:
      "[REAL RESULT] Describe the measured change, for example how long month-end stock counts take now compared with before.",
    services: ["business-systems", "custom-software", "web-apps-dashboards"],
    cover: "/images/placeholders/cover-software.svg",
    coverAlt: "Placeholder cover showing an inventory dashboard layout",
    featured: true,
    sample: true,
  },
  {
    slug: "clinic-website-and-booking",
    title: "Website and online booking for a dental clinic",
    category: "Websites",
    client: "[Client name]",
    industry: "Healthcare",
    summary:
      "A new site where patients choose a dentist, a time and a treatment.",
    challenge:
      "Appointments were booked only by phone during office hours, and the old website did not display properly on mobile phones.",
    built: [
      "Responsive website with treatment and team pages",
      "Online booking connected to the clinic calendar",
      "Automatic email and SMS reminders",
      "Local SEO and Google Business Profile setup",
    ],
    result:
      "[REAL RESULT] Add the share of bookings now made online, or another outcome the client has confirmed.",
    services: [
      "website-development",
      "business-systems",
      "digital-marketing-seo",
    ],
    cover: "/images/placeholders/cover-website.svg",
    coverAlt: "Placeholder cover showing a website layout in a browser window",
    featured: true,
    sample: true,
  },
  {
    slug: "property-launch-microsite",
    title: "Launch microsite for a residential development",
    category: "Microsites",
    client: "[Client name]",
    industry: "Real estate",
    summary: "A single-purpose site to collect viewing requests during launch.",
    challenge:
      "The developer was running paid ads to a general corporate site, and enquiries for the new project were mixed in with everything else.",
    built: [
      "Campaign microsite with floor plans and unit types",
      "Viewing request form connected to the sales team's CRM",
      "Meta and Google conversion tracking",
      "Two headline variants for A/B testing",
    ],
    result:
      "[REAL RESULT] Add the number of viewing requests or the cost per lead the campaign achieved.",
    services: ["microsites-landing-pages", "paid-ads"],
    cover: "/images/placeholders/cover-microsite.svg",
    coverAlt: "Placeholder cover showing a landing page with a form",
    sample: true,
  },
  {
    slug: "restaurant-group-social-media",
    title: "Monthly social media for a restaurant group",
    category: "Social Media",
    client: "[Client name]",
    industry: "Food and beverage",
    summary:
      "Planned content, short videos and community replies for three venues.",
    challenge:
      "Each venue posted irregularly with phone photos, and messages asking about reservations often went unanswered for days.",
    built: [
      "Monthly content calendar per venue",
      "Short-form videos shot on location each month",
      "Message replies during opening hours",
      "Monthly report on reach, saves and reservation enquiries",
    ],
    result:
      "[REAL RESULT] Add the change in reservation enquiries from social channels, with the period it covers.",
    services: [
      "social-media-management",
      "content-creation",
      "video-photography",
    ],
    cover: "/images/placeholders/cover-social.svg",
    coverAlt: "Placeholder cover showing a grid of social media posts",
    featured: true,
    sample: true,
  },
  {
    slug: "logistics-company-rebrand",
    title: "Rebrand for a logistics company",
    category: "Branding",
    client: "[Client name]",
    industry: "Logistics",
    summary:
      "A new identity applied to trucks, uniforms, documents and the website.",
    challenge:
      "The company had grown from a single truck to a regional fleet, but still used a logo made when it started, in three different versions.",
    built: [
      "Logo, color palette and typography",
      "Brand guidelines document",
      "Vehicle livery and uniform designs",
      "Document and email templates",
    ],
    result:
      "[REAL RESULT] Add what the client says changed, for example tender success or recruitment response.",
    services: ["branding-graphic-design"],
    cover: "/images/placeholders/cover-branding.svg",
    coverAlt: "Placeholder cover showing a brand identity board",
    sample: true,
  },
  {
    slug: "engineering-firm-company-profile",
    title: "Interactive company profile for an engineering firm",
    category: "Interactive PDFs",
    client: "[Client name]",
    industry: "Engineering and construction",
    summary:
      "A tender-ready profile with linked sections and a fillable enquiry form.",
    challenge:
      "The firm sent a long scanned profile with every tender. Procurement teams had to scroll to find certifications and past projects.",
    built: [
      "Rewritten and restructured company profile",
      "Linked contents page and section tabs on every page",
      "Project pages linked to photo galleries online",
      "Fillable enquiry form that emails back to the firm",
    ],
    result:
      "[REAL RESULT] Add the client's feedback or a measurable outcome, for example tenders shortlisted.",
    services: ["interactive-pdfs", "company-profiles"],
    cover: "/images/placeholders/cover-pdf.svg",
    coverAlt:
      "Placeholder cover showing an interactive PDF page with navigation tabs",
    sample: true,
  },
]

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug)
export const featuredProjects = projects.filter((p) => p.featured)
