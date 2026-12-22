"use client"

import Link from "next/link"
import { GoogleReviewCard } from "@/components/google-review"
import { GoogleReviews } from "@/components/google-reviews"
import { useI18n } from "@/components/language"
import { googleProfiles } from "@/lib/google"

const posterSrc = "/photos/tours-el-ojoche.jpg"
const whatsapp = "https://wa.me/50587153670"
const maps = googleProfiles.tours.maps

export function ServicesView() {
  const { t } = useI18n()

  return (
    <article>
      <section className="bg-ink px-4 pt-6 pb-8 md:px-6 md:pt-10 md:pb-12">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm tracking-[0.16em] text-primary-foreground/70 uppercase">
            {t.services.eyebrow}
          </p>
          <img
            src={posterSrc}
            alt={t.services.posterAlt}
            className="w-full rounded-2xl shadow-[0_28px_70px_rgba(0,0,0,0.45)]"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <h1 className="max-w-3xl font-heading text-4xl leading-tight text-ink sm:text-6xl">
          {t.services.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">{t.services.lead}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={whatsapp}
            className="inline-flex h-12 items-center rounded-full bg-clay px-6 text-sm font-medium text-white hover:bg-clay/90"
          >
            {t.services.whatsapp}
          </a>
          <Link
            href="/reservar"
            className="inline-flex h-12 items-center rounded-full border border-ink/20 px-6 text-sm text-ink hover:bg-sand"
          >
            {t.services.stay}
          </Link>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">{t.services.score}</p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 md:grid-cols-2 md:px-6">
        <p className="text-lg leading-relaxed">{t.services.p1}</p>
        <p className="leading-relaxed text-foreground/80">{t.services.p2}</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="font-heading text-3xl text-ink">{t.services.offeringsTitle}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.offerings.map((item) => (
            <li key={item.title} className="rounded-2xl bg-sand/70 p-5">
              <h3 className="font-heading text-2xl text-ink">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-foreground/80">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 md:px-6">
        <div>
          <h2 className="font-heading text-3xl text-ink">{t.services.practicalTitle}</h2>
          <dl className="mt-4">
            {t.services.practical.map((row) => (
              <div key={row.label} className="border-b border-border py-3">
                <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                  {row.label}
                </dt>
                <dd className="mt-1">{row.value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={maps}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm underline underline-offset-4"
          >
            {t.services.maps}
          </a>
        </div>
        <div>
          <h2 className="font-heading text-3xl text-ink">{t.services.alsoTitle}</h2>
          <ul className="mt-4 space-y-3">
            {t.services.also.map((item) => (
              <li key={item} className="rounded-xl bg-card px-4 py-3 ring-1 ring-foreground/10">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
        <GoogleReviews kind="tours" />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12 md:px-6">
        <GoogleReviewCard kind="tours" />
      </section>

      <section className="bg-clay text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-[1.1fr_0.9fr] md:px-6">
          <div>
            <h2 className="max-w-xl font-heading text-4xl leading-tight">{t.services.ctaTitle}</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90">{t.services.ctaBody}</p>
            <a
              href={whatsapp}
              className="mt-6 inline-flex h-12 items-center rounded-full bg-white px-6 text-sm font-medium text-ink"
            >
              {t.services.whatsapp}
            </a>
          </div>
          <img
            src="/photos/18-kajak.jpg"
            alt=""
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-[0_18px_40px_rgba(0,0,0,0.2)]"
          />
        </div>
      </section>
    </article>
  )
}
