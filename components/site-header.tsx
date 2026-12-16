"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useI18n } from "@/components/language"
import type { Lang } from "@/lib/types"
import { cn } from "cn"

const languages: Lang[] = ["es", "en"]

export function SiteHeader() {
  const { lang, setLang, t } = useI18n()
  const pathname = usePathname()
  const links = [
    { href: "/", label: t.nav.home },
    { href: "/cabana-balgue", label: t.nav.cabin },
    { href: "/balgue", label: t.nav.area },
    { href: "/tours-ometepe", label: t.nav.services },
    { href: "/reservar", label: t.nav.request },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        {t.skip}
      </a>
      <div className="mx-auto max-w-6xl px-4 py-2.5 md:flex md:items-center md:gap-3 md:px-6 md:py-3">
        <div className="flex items-center justify-between gap-3 md:contents">
        <Link href="/" className="shrink-0 font-heading text-xl leading-none tracking-tight text-ink md:text-2xl">
          El Ojoche
        </Link>
        <div className="flex shrink-0 items-center gap-1 md:order-3" role="group" aria-label="Language">
          {languages.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              aria-pressed={lang === code}
              className={cn(
                "min-h-9 min-w-9 rounded-md px-2 text-xs font-medium tracking-wide uppercase",
                lang === code
                  ? "bg-ink text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {code}
            </button>
          ))}
        </div>
        </div>
        <nav
          className="-mx-4 mt-2 flex items-center gap-1 overflow-x-auto px-4 pb-0.5 md:order-2 md:mx-0 md:mt-0 md:min-w-0 md:flex-1 md:flex-wrap md:overflow-visible md:px-0"
          aria-label="Menu"
        >
          {links.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "shrink-0 rounded-full px-3 py-2 text-sm transition-colors whitespace-nowrap",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/80 hover:bg-sand hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
