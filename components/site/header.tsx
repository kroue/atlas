"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu } from "lucide-react"
import { cn } from "@/lib/utils"
import { navLinks } from "@/content/site"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Wordmark } from "./wordmark"

const isActive = (pathname: string | null, href: string) =>
  pathname !== null && (pathname === href || pathname.startsWith(`${href}/`))

/** Header without route awareness: used as the static-shell fallback. */
export function Header({ pathname = null }: { pathname?: string | null }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-white transition-shadow duration-300",
        scrolled ? "border-line shadow-header" : "border-transparent",
      )}
    >
      <div className="container-site flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          className="flex min-h-11 items-center rounded-sm"
          aria-label="Atlas Media Solutions, home"
        >
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "hover:text-navy-900 relative flex min-h-11 items-center text-[15px] font-medium transition-colors",
                      active
                        ? "text-navy-900 after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:bg-amber-500"
                        : "text-muted-ink",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/contact">Free consultation</Link>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm gap-0 p-0">
              <div className="border-line border-b px-6 py-5">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Site navigation
                </SheetDescription>
                <Wordmark />
              </div>
              <nav aria-label="Mobile" className="px-3 py-4">
                <ul className="flex flex-col">
                  {[
                    { href: "/", label: "Home" },
                    ...navLinks,
                    { href: "/contact", label: "Contact" },
                  ].map((link) => {
                    const active =
                      link.href === "/"
                        ? pathname === "/"
                        : isActive(pathname, link.href)
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-h-12 items-center rounded-lg px-3 text-base font-medium",
                            active
                              ? "bg-soft text-navy-900"
                              : "text-body hover:bg-soft",
                          )}
                        >
                          {link.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </nav>
              <div className="border-line mt-auto border-t p-6">
                <Button asChild size="lg" className="w-full">
                  <Link href="/contact" onClick={() => setMenuOpen(false)}>
                    Get a Free Consultation
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

/** Route-aware header. Must render inside <Suspense> because it reads the pathname. */
export function HeaderWithPathname() {
  const pathname = usePathname()
  return <Header pathname={pathname} />
}
