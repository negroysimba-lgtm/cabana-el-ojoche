"use client"

import { useI18n } from "@/components/language"
import { googleProfiles, type GoogleProfileKind } from "@/lib/google"
import { cn } from "cn"

const tones = {
  cabin: "bg-sand text-ink",
  tours: "bg-ink text-primary-foreground",
} as const

export function GoogleReviewCard({
  kind,
  className,
}: {
  kind: GoogleProfileKind
  className?: string
}) {
  const { t } = useI18n()
  const profile = googleProfiles[kind]
  const copy = t.google[kind]
  const dark = kind === "tours"

  return (
    <section
      className={cn(
        "rounded-3xl px-5 py-6 sm:px-8 sm:py-8",
        tones[kind],
        className
      )}
    >
      <p
        className={cn(
          "text-sm tracking-[0.16em] uppercase",
          dark ? "text-primary-foreground/70" : "text-moss"
        )}
      >
        {copy.eyebrow}
      </p>
      <h2 className="mt-3 max-w-2xl font-heading text-3xl leading-tight sm:text-4xl">
        {copy.title}
      </h2>
      <p
        className={cn(
          "mt-4 max-w-2xl text-base leading-relaxed sm:text-lg",
          dark ? "text-primary-foreground/85" : "text-foreground/85"
        )}
      >
        {copy.body}
      </p>
      <p
        className={cn(
          "mt-3 text-sm",
          dark ? "text-primary-foreground/70" : "text-muted-foreground"
        )}
      >
        {copy.score}
      </p>
      <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
        <a
          href={profile.review}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 w-full items-center justify-center rounded-full bg-clay px-6 text-sm font-medium text-white shadow-[0_10px_24px_rgba(180,90,40,0.28)] hover:bg-clay/90 sm:w-auto"
        >
          {t.google.review}
        </a>
        <a
          href={profile.maps}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex h-12 w-full items-center justify-center rounded-full border px-6 text-sm sm:w-auto",
            dark
              ? "border-white/30 text-white hover:bg-white/10"
              : "border-ink/20 text-ink hover:bg-card"
          )}
        >
          {t.google.listing}
        </a>
      </div>
    </section>
  )
}
