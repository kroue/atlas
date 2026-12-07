import type { LucideIcon } from "lucide-react"
import {
  BookOpen,
  Boxes,
  Cable,
  Camera,
  Clapperboard,
  Code,
  FileText,
  Globe,
  GraduationCap,
  Headset,
  LayoutDashboard,
  Megaphone,
  MousePointerClick,
  Newspaper,
  PanelsTopLeft,
  PenTool,
  Presentation,
  Search,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react"

export type ServiceGroupId = "it" | "media" | "documents"

export type Service = {
  slug: string
  group: ServiceGroupId
  title: string
  icon: LucideIcon
  /** One line for cards and lists. */
  summary: string
  /** Two or three sentences for the Services page. */
  description: string
  included: string[]
}

export type ServiceGroup = {
  id: ServiceGroupId
  title: string
  summary: string
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: "it",
    title: "IT and Software",
    summary:
      "Software, websites, apps and the systems that keep your operations running.",
  },
  {
    id: "media",
    title: "Digital Media",
    summary:
      "Content, design and campaigns that get your business seen by the right people.",
  },
  {
    id: "documents",
    title: "Interactive Documents",
    summary:
      "PDFs, decks and brochures that readers can click through, fill in and act on.",
  },
]

export const services: Service[] = [
  // IT and Software
  {
    slug: "custom-software",
    group: "it",
    title: "Custom Software Development",
    icon: Code,
    summary: "Software built around how your team actually works.",
    description:
      "When off-the-shelf tools force your team into workarounds, we build software that fits your process instead. We start from the tasks people do every day and design the screens, data and permissions around them.",
    included: [
      "Requirements workshop and written scope",
      "UX wireframes and clickable prototype",
      "Front-end, back-end and database development",
      "User roles, permissions and audit history",
      "Testing, deployment and handover documentation",
    ],
  },
  {
    slug: "system-integration",
    group: "it",
    title: "Programming and System Integration",
    icon: Cable,
    summary: "Connect the tools you already pay for so data moves on its own.",
    description:
      "Re-typing the same order into three systems costs hours and causes errors. We connect your accounting, CRM, e-commerce and internal tools through their APIs so information flows between them automatically.",
    included: [
      "Audit of current tools and data flows",
      "API integrations and webhooks",
      "Data migration and cleanup",
      "Scheduled syncs and error alerts",
      "Integration documentation",
    ],
  },
  {
    slug: "website-development",
    group: "it",
    title: "Website Development",
    icon: Globe,
    summary: "Fast, accessible business websites that are easy to update.",
    description:
      "Your website is often the first conversation a client has with you. We build sites that load quickly, read clearly on a phone and let your team edit content without calling a developer.",
    included: [
      "Sitemap, content structure and copy guidance",
      "Custom design matched to your brand",
      "Responsive build for phone, tablet and desktop",
      "Content management system setup",
      "SEO foundations, analytics and launch",
    ],
  },
  {
    slug: "microsites-landing-pages",
    group: "it",
    title: "Microsite and Landing Page Development",
    icon: PanelsTopLeft,
    summary: "Focused pages for one campaign, product or event.",
    description:
      "A campaign needs a page with one message and one action, not a link to your homepage. We design and build landing pages and microsites that are ready for paid traffic, with tracking in place from day one.",
    included: [
      "Campaign page design and copy structure",
      "Lead forms connected to your inbox or CRM",
      "Conversion tracking and ad pixel setup",
      "A/B test variants on request",
      "Hosting on your domain or a subdomain",
    ],
  },
  {
    slug: "mobile-apps",
    group: "it",
    title: "Mobile App Development",
    icon: Smartphone,
    summary: "iOS and Android apps from one shared codebase.",
    description:
      "We build mobile apps for customers and for field teams using cross-platform frameworks, so you maintain one codebase for both stores. We handle the store submission process with you.",
    included: [
      "App flows, wireframes and UI design",
      "Cross-platform development for iOS and Android",
      "Push notifications and offline support",
      "Connection to your existing systems",
      "App Store and Google Play submission",
    ],
  },
  {
    slug: "web-apps-dashboards",
    group: "it",
    title: "Web Application and Dashboard Development",
    icon: LayoutDashboard,
    summary:
      "Browser-based tools and dashboards that put your numbers in one place.",
    description:
      "Managers should not have to export five spreadsheets to see how the week went. We build web applications and reporting dashboards that pull data from your systems and show it the way your team reads it.",
    included: [
      "Metrics and reporting requirements session",
      "Dashboard and data visualization design",
      "Secure login and role-based views",
      "Exports to Excel and PDF",
      "Hosting, monitoring and backups",
    ],
  },
  {
    slug: "business-systems",
    group: "it",
    title: "Business Systems",
    icon: Boxes,
    summary:
      "Inventory, point of sale and booking platforms for daily operations.",
    description:
      "We set up or build the systems that run your day: stock tracking across branches, point of sale for your counters and online booking for appointments or rooms. Each is configured to your products, pricing and staff.",
    included: [
      "Inventory and stock management",
      "Point of sale setup and staff training",
      "Online booking and scheduling platforms",
      "Reports for sales, stock and bookings",
      "Data import from your current system",
    ],
  },
  {
    slug: "it-consulting-support",
    group: "it",
    title: "IT Consulting and Technical Support",
    icon: Headset,
    summary: "Practical technical advice and a team to call when things break.",
    description:
      "Not every business needs a full-time IT department, but every business needs someone to ask. We advise on tools, licences and security, and provide support for your staff when something stops working.",
    included: [
      "Technology review and recommendations",
      "Software and vendor selection",
      "Remote helpdesk for your staff",
      "Device, email and account setup",
      "Security and backup checks",
    ],
  },
  {
    slug: "maintenance-hosting-security",
    group: "it",
    title: "Website Maintenance, Hosting, and Security",
    icon: ShieldCheck,
    summary:
      "Updates, backups and monitoring so your site stays online and safe.",
    description:
      "Websites need care after launch. We host, update and monitor your site, keep backups you can restore from, and fix issues before your customers notice them.",
    included: [
      "Managed hosting and SSL certificates",
      "Software and plugin updates",
      "Daily backups and restore on request",
      "Uptime and security monitoring",
      "Monthly content edits within an agreed allowance",
    ],
  },
  // Digital Media
  {
    slug: "social-media-management",
    group: "media",
    title: "Social Media Management",
    icon: Users,
    summary: "Consistent posting, community replies and monthly reporting.",
    description:
      "We plan, write, design and schedule your posts each month, reply to comments and messages within agreed hours, and report on what worked so the next month's plan improves.",
    included: [
      "Monthly content calendar for your approval",
      "Post design, captions and hashtags",
      "Scheduling across your chosen platforms",
      "Comment and message moderation",
      "Monthly performance report",
    ],
  },
  {
    slug: "content-creation",
    group: "media",
    title: "Content Creation",
    icon: Clapperboard,
    summary: "Graphics, short-form video and copywriting in your brand voice.",
    description:
      "Good content explains what you do in a way people stop to read. We produce graphics, short vertical videos and written copy that match your brand and suit each platform's format.",
    included: [
      "Social graphics and carousels",
      "Short-form video for Reels, TikTok and Shorts",
      "Website and campaign copywriting",
      "Product and service descriptions",
      "Editable source files",
    ],
  },
  {
    slug: "branding-graphic-design",
    group: "media",
    title: "Branding and Graphic Design",
    icon: PenTool,
    summary: "Logos, brand guidelines and the materials that carry them.",
    description:
      "A clear brand makes a small business look established and a large one look consistent. We design logos and visual identities, then apply them to everything from business cards to signage.",
    included: [
      "Logo design and variations",
      "Color, typography and usage guidelines",
      "Business cards, letterheads and templates",
      "Social media profile kit",
      "Print-ready and web-ready files",
    ],
  },
  {
    slug: "digital-marketing-seo",
    group: "media",
    title: "Digital Marketing and SEO",
    icon: Search,
    summary: "Help the people already searching for your service find you.",
    description:
      "We improve how your site appears in search results through technical fixes, useful content and local listings, and we plan marketing activity around the channels your customers actually use.",
    included: [
      "Technical SEO audit and fixes",
      "Keyword research and content plan",
      "Google Business Profile optimization",
      "Email marketing setup",
      "Monthly ranking and traffic reports",
    ],
  },
  {
    slug: "video-photography",
    group: "media",
    title: "Video Production and Photography",
    icon: Camera,
    summary: "Product, team and event shoots for web, social and print.",
    description:
      "Real photos of your team, products and premises build more trust than stock images. We plan, shoot and edit photo and video content for your website, social channels and printed materials.",
    included: [
      "Shoot planning and shot list",
      "On-location photo and video shoots",
      "Editing, color grading and captions",
      "Formats cut for each platform",
      "Licensed music and full usage rights",
    ],
  },
  {
    slug: "paid-ads",
    group: "media",
    title: "Paid Ads Management",
    icon: Megaphone,
    summary: "Facebook, Instagram and Google campaigns with clear reporting.",
    description:
      "We set up, run and adjust paid campaigns on Meta and Google, with budgets you control and reports that show cost per lead or sale in plain terms.",
    included: [
      "Audience and campaign strategy",
      "Ad creative and copy",
      "Pixel, conversion and analytics setup",
      "Weekly optimization",
      "Monthly report with spend and results",
    ],
  },
  // Interactive Documents
  {
    slug: "interactive-pdfs",
    group: "documents",
    title: "Interactive PDFs",
    icon: MousePointerClick,
    summary:
      "Clickable navigation, linked contents, buttons and fillable forms.",
    description:
      "A long PDF is hard to use if readers have to scroll to find anything. We build PDFs with a linked contents page, navigation buttons on every page, embedded links and form fields people can fill in and send back.",
    included: [
      "Linked table of contents and bookmarks",
      "Navigation buttons on every page",
      "Embedded web, email and phone links",
      "Fillable form fields and checkboxes",
      "Testing in common PDF readers",
    ],
  },
  {
    slug: "company-profiles",
    group: "documents",
    title: "Company Profiles and Capability Decks",
    icon: Newspaper,
    summary: "The document you send when a buyer asks who you are.",
    description:
      "Tender committees and procurement teams often decide from a company profile alone. We write and design profiles and capability statements that answer their questions in the order they ask them.",
    included: [
      "Content outline and copy editing",
      "Layout and infographic design",
      "Project and client highlight pages",
      "Interactive navigation",
      "Print and digital versions",
    ],
  },
  {
    slug: "brochures-catalogs-menus",
    group: "documents",
    title: "Digital Brochures, Catalogs, and Menus",
    icon: BookOpen,
    summary: "Product catalogs and menus that link straight to ordering.",
    description:
      "We turn product ranges and menus into digital documents where each item can link to a product page, an order form or a WhatsApp chat, and keep them easy to update when prices change.",
    included: [
      "Catalog structure and page templates",
      "Product photography layout",
      "Links to ordering or enquiry",
      "Price list updates on request",
      "Print-ready export",
    ],
  },
  {
    slug: "proposals-reports",
    group: "documents",
    title: "Proposals, Reports, and Annual Reports",
    icon: FileText,
    summary: "Clear layouts for documents that need to be read and approved.",
    description:
      "We design proposals that help you win work and reports that board members and stakeholders can actually follow, with charts, summaries and navigation that make long documents manageable.",
    included: [
      "Reusable proposal templates",
      "Report and annual report layout",
      "Charts and data visualization",
      "Executive summary design",
      "Accessible PDF export",
    ],
  },
  {
    slug: "presentation-design",
    group: "documents",
    title: "Presentation Design",
    icon: Presentation,
    summary: "PowerPoint and Google Slides decks and reusable templates.",
    description:
      "We redesign pitch decks, sales presentations and internal decks so each slide makes one point, and build master templates your team can reuse without breaking the layout.",
    included: [
      "Slide redesign and story structure",
      "Master templates in PowerPoint or Google Slides",
      "Icons, charts and diagrams",
      "Speaker notes on request",
      "Editable source files",
    ],
  },
  {
    slug: "ebooks-manuals-training",
    group: "documents",
    title: "E-books, Manuals, and Training Materials",
    icon: GraduationCap,
    summary:
      "Guides and courseware staff and customers can follow step by step.",
    description:
      "We format e-books, product manuals, SOPs and training handbooks with clear hierarchy, step-by-step layouts, linked sections and quizzes or checklists where they help people learn.",
    included: [
      "Content structure and editing",
      "Step-by-step and diagram layouts",
      "Linked sections and glossary",
      "Checklists and fillable worksheets",
      "Digital and print editions",
    ],
  },
]

export const servicesByGroup = (group: ServiceGroupId) =>
  services.filter((s) => s.group === group)

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug)
