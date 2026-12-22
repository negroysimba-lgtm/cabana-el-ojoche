"use client"

import { useI18n } from "@/components/language"
import { googleProfiles, type GoogleProfileKind } from "@/lib/google"
import { googleReviews, googleScores } from "@/lib/google-reviews"

function formatDate(value: string, lang: "es" | "en") {
  const date = new Date(`${value}T12:00:00Z`)
  return new Intl.DateTimeFormat(lang === "es" ? "es-NI" : "en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date)
}

export function GoogleReviews({ kind }: { kind: GoogleProfileKind }) {
  const { t, lang } = useI18n()
  const copy = t.google.reviews[kind]
  const score = googleScores[kind]
  const rating = lang === "es" ? score.rating.replace(".", ",") : score.rating

  return (
    <section className="mt-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm tracking-[0.16em] text-moss uppercase">{copy.eyebrow}</p>
          <h2 className="mt-2 font-heading text-3xl text-ink">{copy.title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/75">
            {copy.lead}
          </p>
        </div>
        <p className="text-sm text-muted-foreground">
          {rating} · {score.count} {t.google.reviews.count}
        </p>
      </div>
      <ul className="mt-6 grid gap-3 md:grid-cols-2">
        {googleReviews[kind].map((review) => (
          <li
            key={`${review.name}-${review.date}`}
            className="rounded-2xl bg-card px-4 py-4 ring-1 ring-foreground/8"
          >
            <p className="text-sm tracking-wide text-clay" aria-label={`${review.stars} / 5`}>
              {"★".repeat(review.stars)}
              <span className="text-border">{"★".repeat(5 - review.stars)}</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/85">“{review.quote}”</p>
            <p className="mt-3 text-xs text-muted-foreground">
              {review.name} · {formatDate(review.date, lang)} · Google
            </p>
          </li>
        ))}
      </ul>
      <a
        href={googleProfiles[kind].maps}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
      >
        {t.google.reviews.all}
      </a>
    </section>
  )
}
