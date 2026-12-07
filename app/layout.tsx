import type { Metadata, Viewport } from "next"
import { Suspense } from "react"
import { Inter, Plus_Jakarta_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { site } from "@/content/site"
import { Header, HeaderWithPathname } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { ChatButton } from "@/components/site/chat-button"
import { JsonLd } from "@/components/site/bits"

// Inter for body text: built for screen legibility at 16 to 18px.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})
// Plus Jakarta Sans for headings: geometric and confident, warmer than a pure grotesk.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | IT, Software and Digital Media Services`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = {
  themeColor: "#0b1f3a",
}

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  foundingDate: String(site.founded),
  telephone: site.phoneDisplay,
  ...(site.email ? { email: site.email } : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.country,
  },
  ...(site.social.length ? { sameAs: site.social.map((s) => s.href) } : {}),
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="bg-navy-900 sr-only z-50 rounded-lg px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to main content
        </a>
        <Suspense fallback={<Header />}>
          <HeaderWithPathname />
        </Suspense>
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <ChatButton />
        <JsonLd data={organizationLd} />
        {/* Vercel serves the analytics script only on its own platform. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  )
}
