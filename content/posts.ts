/**
 * Insights posts. Add a post by adding an object here; the index, post page and sitemap read from it.
 * PLACEHOLDER: these two posts are samples. Edit or replace them, add a real author and date,
 * and set `sample: false`.
 */

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }

export type Post = {
  slug: string
  title: string
  excerpt: string
  /** ISO date, YYYY-MM-DD. */
  date: string
  author: string
  readingMinutes: number
  topic: string
  body: PostBlock[]
  sample: boolean
}

export const posts: Post[] = [
  {
    slug: "website-microsite-or-landing-page",
    title:
      "Website, microsite or landing page: which one does your campaign need?",
    excerpt:
      "They sound similar and often get built the same way, but each one answers a different question. Here is how to choose.",
    date: "2026-11-18",
    author: "[Author name]",
    readingMinutes: 4,
    topic: "Websites",
    sample: true,
    body: [
      {
        type: "p",
        text: "When a new product, event or promotion is coming up, the first question is usually where to send people. The answer depends less on budget and more on what you want a visitor to do when they arrive.",
      },
      { type: "h2", text: "Your main website answers: who are you?" },
      {
        type: "p",
        text: "Your website serves many visitors at once: potential clients, job applicants, suppliers and existing customers looking for a phone number. It needs navigation, several pages and room to grow. That breadth is exactly why it is a poor destination for a focused campaign.",
      },
      {
        type: "h2",
        text: "A landing page answers: will you take this one action?",
      },
      {
        type: "p",
        text: "A landing page has one message and one action, such as booking a call, claiming an offer or registering for an event. It usually has no main navigation, so nothing competes with the action. It is the right choice for paid ads, because you can measure exactly what each click produced.",
      },
      {
        type: "h2",
        text: "A microsite answers: can you explore this one thing?",
      },
      {
        type: "p",
        text: "A microsite sits between the two. It is a small, separate site of a few pages about a single product, project or event, often on its own domain or subdomain. Property launches, product lines and annual campaigns are good fits, because visitors need more than one page of information but should not get lost in your main site.",
      },
      { type: "h2", text: "A quick way to decide" },
      {
        type: "ul",
        items: [
          "One action and paid traffic: build a landing page.",
          "Several pages about one product, project or event: build a microsite.",
          "Ongoing information about your whole business: improve your main website.",
        ],
      },
      {
        type: "p",
        text: "Whichever you choose, set up tracking before launch. A campaign page without conversion tracking leaves you guessing about what your ad budget achieved.",
      },
    ],
  },
  {
    slug: "company-profile-pdf-buyers-read",
    title: "What to put in a company profile PDF so buyers actually read it",
    excerpt:
      "Procurement teams skim. A profile that is built around their questions, with links that jump straight to answers, gets read.",
    date: "2026-10-30",
    author: "[Author name]",
    readingMinutes: 5,
    topic: "Interactive Documents",
    sample: true,
    body: [
      {
        type: "p",
        text: "Many company profiles are written from the inside out: history first, then mission, then a long list of services. The person reading it usually wants the opposite order. They are checking whether you can do the job, whether you have done it before and how to contact you.",
      },
      { type: "h2", text: "Start with what the buyer is checking" },
      {
        type: "ul",
        items: [
          "What you do, in one or two sentences on the first page.",
          "Licences, registrations and certifications, with numbers and expiry dates.",
          "Relevant past projects, each with the client type, scope and outcome.",
          "Team size and key people, if the buyer is evaluating capacity.",
          "Contact details on every page, not only the last one.",
        ],
      },
      { type: "h2", text: "Make it easy to jump around" },
      {
        type: "p",
        text: "A linked contents page lets a reader go straight to the section they care about. Small navigation tabs on each page let them move between sections without scrolling back to the start. These are simple to add during layout and make a large difference for anyone reading on a laptop.",
      },
      { type: "h2", text: "Let the reader act without leaving the PDF" },
      {
        type: "p",
        text: "Add links to your website, email and phone that open with one click. If you want enquiries, include a short fillable form and a button that emails it back to you. Keep the form to the details you genuinely need to reply.",
      },
      { type: "h2", text: "Keep a print version too" },
      {
        type: "p",
        text: "Some committees still print documents for meetings. Export a print version with the same content, where links are replaced with short readable addresses, so nothing is lost on paper.",
      },
    ],
  },
]

export const getPost = (slug: string) => posts.find((p) => p.slug === slug)
