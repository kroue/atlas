# Atlas Media Solutions website

Marketing site for Atlas Media Solutions: Next.js 16 (App Router), TypeScript, Tailwind CSS 4, shadcn/ui on Radix, Motion, React Hook Form with Zod, Resend.

[PLACEHOLDERS.md](PLACEHOLDERS.md) lists the details still to add (email, address, social links, domain) and the content to double-check.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Command                       | What it does                                              |
| ----------------------------- | --------------------------------------------------------- |
| `npm run dev`                 | Development server                                        |
| `npm run build` / `npm start` | Production build and server                               |
| `npm run lint`                | ESLint                                                    |
| `npm run typecheck`           | TypeScript, strict mode                                   |
| `npm run format`              | Prettier, including Tailwind class sorting                |
| `npm run build:pdf`           | Rebuilds the sample interactive PDF in `public/downloads` |

## Where things live

```
app/            Pages, metadata, sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg, apple-icon.tsx
app/contact/    Contact page and the server action that sends email
components/ui/  shadcn/ui primitives (button, input, textarea, label, sheet)
components/site Site components: header, footer, cards, form, hero mockup
content/        All copy and data as typed TypeScript. Edit here, not in components.
lib/            Contact schema (shared by browser and server), SEO helper, formatting
public/         Brand files, portfolio and client images, the sample PDF
scripts/        Sample PDF generator
```

### Adding content

- **Project:** add an object to `content/projects.ts`. The portfolio, case study page and sitemap update automatically. Category filters appear once projects span two or more categories. Put the screenshot in `public/images/portfolio/` and point `cover` at it.
- **Blog post:** add an object to `content/posts.ts`.
- **Service:** edit `content/services.ts`. The home page, services page, contact form options, footer and JSON-LD all read from it.
- **Client logos:** `content/people.ts`. The logo row on the home page shows every entry.
- **Company details:** `content/site.ts` (phone, WhatsApp, hours, email, map, social links). Empty values hide what uses them.

## Design tokens

Colors, fonts, shadows and radius are defined once in `app/globals.css` under `@theme`.

- Navy `#0b1f3a` is the brand color: hero, page headers, footer.
- Amber `#f5a524` is the only accent: buttons and highlights. On white backgrounds, links use the darker `#9a4a06` so they pass WCAG AA.
- Plus Jakarta Sans for headings, Inter for body, both self-hosted through `next/font`.
- Logo: an "A" whose amber crossbar runs past both legs. It is drawn in `components/site/wordmark.tsx`, `app/icon.svg`, `app/apple-icon.tsx`, `app/opengraph-image.tsx` and `public/brand/`; change all of them together.
- Identity motif: amber print crop marks (`.crop-marks`) frame the main visual on key pages.

## Contact form

Until `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set, the form opens WhatsApp with the visitor's message filled in, so no enquiry is lost. Once they are set (and the site redeployed), `app/contact/actions.ts` takes over: it validates with the same Zod schema as the browser, drops honeypot submissions, limits each IP to 5 messages per 10 minutes, and sends through Resend with the visitor's address as reply-to.

The rate limit is kept in memory, so it resets when a serverless instance restarts. If spam gets through, move it to Upstash Redis or Vercel KV.

## Deploy on Vercel

1. Push the repository to GitHub and import it in Vercel. Preview deployments are created for every branch and pull request automatically.
2. Add the variables from `.env.example` under Project Settings > Environment Variables.
3. Add your domain under Project Settings > Domains. Vercel issues the HTTPS certificate.
4. Turn on Web Analytics in the Vercel dashboard. The `<Analytics />` component loads only on Vercel.

## Notes

- Cache Components is on. Unknown `/portfolio/...` and `/blog/...` URLs render the 404 page with a `noindex` tag, but the HTTP status is 200 because the page shell starts streaming first. This is documented Next.js behavior. If you need a true 404 status, check the slug in `proxy.ts`.
- The two `[slug]` routes set `instant = false` because every part of those pages depends on the slug.
