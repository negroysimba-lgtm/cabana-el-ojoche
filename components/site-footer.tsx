"use client"

import { useI18n } from "@/components/language"
import { googleProfiles } from "@/lib/google"
import { cn } from "cn"

const listing =
  "https://www.booking.com/hotel/ni/cabana-el-ojoche.html"

const linkClass =
  "text-sm underline decoration-primary-foreground/40 underline-offset-4 hover:decoration-primary-foreground"

export function SiteFooter({ className }: { className?: string }) {
  const { t } = useI18n()
  const links = [
    { href: listing, label: t.footer.booking },
    { href: googleProfiles.cabin.maps, label: t.footer.cabin },
    { href: googleProfiles.cabin.review, label: t.footer.reviewCabin },
    { href: googleProfiles.tours.maps, label: t.footer.tours },
    { href: googleProfiles.tours.review, label: t.footer.reviewTours },
  ]

  return (
    <footer className={cn("border-t border-white/10 bg-ink text-primary-foreground", className)}>
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 md:px-6">
        <p className="font-heading text-2xl">{t.footer.line}</p>
        <p className="max-w-xl text-sm text-primary-foreground/75">{t.footer.note}</p>
        <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-2">
          {links.map((link) => (
            <li key={link.href + link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("https://www.booking.com") ? undefined : "_blank"}
                rel={link.href.startsWith("https://www.booking.com") ? undefined : "noopener noreferrer"}
                className={linkClass}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
