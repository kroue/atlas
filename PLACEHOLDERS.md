# What is still missing

The site is ready to publish. These items are optional or waiting on details you don't have yet. Each one switches on by itself once you fill it in.

## When you have them (`content/site.ts`)

- [ ] **Business email.** Set `email`. It then appears in the footer, contact page, privacy policy and structured data.
- [ ] **Email delivery for the contact form.** Until this is set, the form opens WhatsApp with the visitor's message filled in. To receive form messages by email instead, create a Resend account, verify your domain, and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` in Vercel (see `.env.example`), then redeploy.
- [ ] **Office address.** Set `mapQuery` to the address as you would type it into Google Maps. The map then appears on the contact page.
- [ ] **Messenger.** Set `messengerUrl` (e.g. `https://m.me/yourpage`) to add the Messenger button.
- [ ] **Social profiles.** Add entries to `social`, e.g. `{ label: "Facebook", href: "https://www.facebook.com/yourpage" }`.
- [ ] **Domain.** Add it in Vercel, then set `NEXT_PUBLIC_SITE_URL`. Until then the Vercel address is used for links, the sitemap and share previews.

## Please check

- [ ] **Office hours.** Set to Monday to Friday, 8:00 AM to 5:00 PM. Change `hours` if you open on Saturdays.
- [ ] **MEEDO case study** (`content/projects.ts`). Written from the MEEDO and MEEDO-READER repositories. Confirm the wording, and that South Wao Water System agrees to be named and to have its logo shown on the home page and case study. The repositories credit Sysware Computer Sales & Services as the system's owner, so check you are comfortable presenting it as Atlas work.
- [ ] **MEEDO screenshots.** The cover is an illustration drawn from the real screens with demo data. Real screenshots (16:10, no residents' personal data) can replace `public/images/portfolio/meedo-cover.svg`.
- [ ] **Promises and claims.** "We reply within one working day", "first consultation free", the Why Atlas points (written scope first, you own what we make, support plans) and the package tiers are written as sensible defaults. Change any that don't match how you work.
- [ ] **Budget ranges** (`content/company.ts`). In Philippine pesos; adjust the bands if needed.
- [ ] **Privacy policy** (`app/privacy/page.tsx`). Drafted for the Data Privacy Act of 2012. Have a lawyer review it, and name your Data Protection Officer if you want a person listed.

## Brand files

- `public/brand/atlas-logo.svg` (for light backgrounds), `atlas-logo-white.svg` (for dark backgrounds) and `atlas-mark.svg` (square, for profile pictures). The text in the two logo files needs the Plus Jakarta Sans font installed; convert the text to outlines before sending them to a printer.
