import type { LucideIcon } from "lucide-react"
import { Compass, ClipboardList, Hammer, Rocket, LifeBuoy } from "lucide-react"

export type ProcessStep = {
  id: string
  title: string
  icon: LucideIcon
  summary: string
  activities: string[]
  youGet: string
  yourPart: string
}

/** PLACEHOLDER: confirm each step matches how your team actually works. */
export const processSteps: ProcessStep[] = [
  {
    id: "discover",
    title: "Discover",
    icon: Compass,
    summary:
      "We learn how your business works, who you serve and what is not working today.",
    activities: [
      "Kick-off call with the people who will use the result",
      "Review of your current website, tools, content and competitors",
      "Agreement on what success looks like for this project",
    ],
    youGet: "A short discovery summary with goals and constraints in writing.",
    yourPart: "One call and access to anything we need to review.",
  },
  {
    id: "plan",
    title: "Plan",
    icon: ClipboardList,
    summary:
      "We turn what we learned into a scope, a timeline and a fixed quote you can approve.",
    activities: [
      "Sitemap, feature list or content plan, depending on the project",
      "Wireframes or a sample layout for key screens and pages",
      "Timeline with review dates on your calendar",
    ],
    youGet: "A written scope and quote. Nothing is built until you approve it.",
    yourPart: "Review the scope and tell us what to change.",
  },
  {
    id: "build",
    title: "Build",
    icon: Hammer,
    summary:
      "We design, write, develop or produce the work in stages, with reviews built in.",
    activities: [
      "Design first, then development or production",
      "Review links or drafts at each agreed checkpoint",
      "Testing on real devices, browsers and PDF readers",
    ],
    youGet:
      "Working previews you can click, read or watch before anything goes live.",
    yourPart: "Feedback at each checkpoint, usually within two working days.",
  },
  {
    id: "launch",
    title: "Launch",
    icon: Rocket,
    summary:
      "We put the work live, check it in its real environment and train your team.",
    activities: [
      "Final checks for speed, accessibility, links and forms",
      "Go-live on your domain, app stores, social channels or print",
      "Walkthrough session and written guide for your team",
    ],
    youGet:
      "The finished work, plus all source files, logins and documentation.",
    yourPart: "Final sign-off and a short training session.",
  },
  {
    id: "support",
    title: "Support",
    icon: LifeBuoy,
    summary:
      "We stay available for fixes, updates and the next round of improvements.",
    activities: [
      "Bug fixes for issues found after launch",
      "Optional monthly maintenance, hosting or content plans",
      "Quarterly check-in to plan improvements",
    ],
    youGet: "A named contact and an agreed response time for support requests.",
    yourPart: "Tell us when something changes in your business.",
  },
]

export type Strength = { title: string; body: string }

/** PLACEHOLDER: confirm these promises are true for your company before launch. */
export const strengths: Strength[] = [
  {
    title: "One team for code, content and documents",
    body: "Your website, social posts and company profile come from people who talk to each other, so the message and design stay consistent everywhere.",
  },
  {
    title: "A written scope before any work starts",
    body: "You approve the scope, timeline and price in writing first. If something changes, we agree the change before we do it.",
  },
  {
    title: "You own what we make",
    body: "Source code, design files, accounts and domains are handed over in your name at launch.",
  },
  {
    title: "Support after launch",
    body: "Hosting, maintenance and content updates are available as monthly plans, so the work keeps running after the project ends.",
  },
]

export type Value = { title: string; body: string }

export const values: Value[] = [
  {
    title: "Clarity over jargon",
    body: "We explain technical choices in plain language so you can make decisions with confidence.",
  },
  {
    title: "Build for the real user",
    body: "We design around the person using the screen, page or document, not around what looks impressive in a pitch.",
  },
  {
    title: "Finish properly",
    body: "Testing, documentation and handover are part of the job, not extras.",
  },
  {
    title: "Stay accountable",
    body: "We give honest timelines, report progress without being asked and own our mistakes.",
  },
]

export type PackageTier = {
  id: string
  name: string
  goodFor: string
  scope: string[]
  includes: string[]
  quoteService: string
}

/** No prices on purpose: every quote is scoped first. PLACEHOLDER: adjust tiers to what you sell. */
export const packages: PackageTier[] = [
  {
    id: "starter",
    name: "Starter",
    goodFor:
      "New and small businesses that need a professional presence online quickly.",
    scope: [
      "Business website of up to 5 pages",
      "Logo refresh or simple brand kit",
      "Social media profile setup on two platforms",
    ],
    includes: [
      "Mobile-friendly design",
      "Contact form and WhatsApp button",
      "Google Business Profile setup",
      "One month of post-launch support",
    ],
    quoteService: "website-development",
  },
  {
    id: "business",
    name: "Business",
    goodFor:
      "Growing teams that need a stronger website plus regular content and marketing.",
    scope: [
      "Custom website with content management",
      "Monthly social media management",
      "Interactive company profile PDF",
    ],
    includes: [
      "Brand guidelines",
      "SEO foundations and analytics",
      "Monthly performance report",
      "Hosting, maintenance and security plan",
    ],
    quoteService: "social-media-management",
  },
  {
    id: "custom",
    name: "Custom",
    goodFor:
      "Corporate clients and organizations with software, integration or multi-channel needs.",
    scope: [
      "Custom software, web apps or mobile apps",
      "System integration with your existing tools",
      "Campaigns across web, social and print",
    ],
    includes: [
      "Discovery workshop and written specification",
      "Dedicated project lead",
      "Staged delivery with review checkpoints",
      "Support agreement with response times",
    ],
    quoteService: "custom-software",
  },
]

export const budgetRanges = [
  "Under $1,000",
  "$1,000 to $5,000",
  "$5,000 to $15,000",
  "$15,000 to $50,000",
  "Over $50,000",
  "Not sure yet",
] as const
