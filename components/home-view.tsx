"use client"

import Link from "next/link"
import { Gallery } from "@/components/gallery"
import { GoogleReviewCard } from "@/components/google-review"
import { GoogleReviews } from "@/components/google-reviews"
import { useI18n } from "@/components/language"
import { photos } from "@/lib/photos"

export function HomeView() {
  const { t, lang } = useI18n()
  const preview = [photos[0], photos[4], photos[3], photos[7], photos[15], photos[9]]

  return (
    <>
      <section className="relative min-h-[92svh] overflow-hidden">
        <img
          src="/photos/01-cabana.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/15" />
        <div className="relative mx-auto flex min-h-[92svh] max-w-6xl flex-col justify-end px-4 pt-24 pb-28 md:px-6 md:pb-28">
          <p className="text-sm tracking-[0.18em] text-primary-foreground/80 uppercase">
            {t.hero.kicker}
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-5xl leading-[0.95] text-primary-foreground sm:text-7xl">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
            {t.hero.lead}
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/reservar"
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-clay px-6 text-sm font-medium text-white shadow-[0_10px_24px_rgba(180,90,40,0.45)] hover:bg-clay/90 sm:w-auto"
            >
              {t.hero.primary}
            </Link>
            <Link
              href="/cabana-balgue#fotos"
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-white/40 px-6 text-sm text-white hover:bg-white/10 sm:w-auto"
            >
              {t.hero.secondary}
            </Link>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-8 grid max-w-6xl gap-3 px-4 sm:grid-cols-3 md:px-6">
        {t.pull.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl bg-card px-5 py-4 shadow-[0_16px_40px_rgba(40,30,15,0.12)] ring-1 ring-foreground/10"
          >
            <p className="font-heading text-4xl text-clay">{item.value}</p>
            <p className="mt-1 text-sm text-foreground/80">{item.label}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.1fr_0.9fr] md:px-6 md:py-24">
        <div>
          <p className="text-sm tracking-[0.16em] text-moss uppercase">{t.story.eyebrow}</p>
          <h2 className="mt-3 font-heading text-4xl leading-tight text-ink sm:text-5xl">
            {t.story.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed">{t.story.p1}</p>
          <p className="mt-4 leading-relaxed text-foreground/80">{t.story.p2}</p>
        </div>
        <img
          src="/photos/04-tuin-tafel.jpg"
          alt={photos[3].alt[lang]}
          className="h-full max-h-[540px] w-full rounded-2xl object-cover"
        />
      </section>

      <section className="border-y border-border bg-card">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-border sm:grid-cols-5">
          {t.facts.map((fact) => (
            <div key={fact.label} className="bg-card px-4 py-5">
              <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                {fact.label}
              </dt>
              <dd className="mt-1 font-heading text-xl text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-4xl text-ink">{t.gallery.title}</h2>
            <p className="mt-3 max-w-2xl text-foreground/80">{t.gallery.lead}</p>
          </div>
          <Link href="/cabana-balgue#fotos" className="text-sm underline underline-offset-4">
            {t.hero.secondary}
          </Link>
        </div>
        <Gallery items={preview} showFilters={false} />
      </section>

      <section className="bg-moss text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-[1fr_1fr] md:px-6 md:py-20">
          <div>
            <p className="text-sm tracking-[0.16em] uppercase text-primary-foreground/70">
              {t.host.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-4xl">{t.host.title}</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-primary-foreground/85">
              {t.host.body}
            </p>
            <Link
              href="/tours-ometepe"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-clay px-5 text-sm font-medium text-white hover:bg-clay/90"
            >
              {t.host.more}
            </Link>
          </div>
          <figure className="rounded-2xl bg-ink/30 p-6">
            <blockquote className="font-heading text-2xl leading-snug">
              “{t.reviews[4].quote}”
            </blockquote>
            <figcaption className="mt-4 text-sm text-primary-foreground/70">
              {t.reviews[4].name} · {t.reviews[4].place}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <h2 className="font-heading text-4xl text-ink">{t.reviewsTitle}</h2>
        <p className="mt-3 max-w-2xl text-foreground/80">{t.reviewsLead}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {t.scores.map((score, index) => (
            <li
              key={score.label}
              className={
                index === 0
                  ? "rounded-xl bg-ink px-4 py-4 text-primary-foreground"
                  : "rounded-xl bg-card px-4 py-4 ring-1 ring-foreground/10"
              }
            >
              <p className={index === 0 ? "font-heading text-4xl text-clay" : "font-heading text-3xl text-ink"}>
                {score.value}
              </p>
              <p className={index === 0 ? "mt-1 text-sm text-primary-foreground/75" : "mt-1 text-sm text-muted-foreground"}>
                {score.label}
              </p>
            </li>
          ))}
        </ul>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {t.reviews.map((review) => (
            <li key={review.name} className="rounded-2xl bg-sand/70 p-5">
              <p className="leading-relaxed">“{review.quote}”</p>
              <p className="mt-3 text-sm text-muted-foreground">
                {review.name} · {review.place}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
        <GoogleReviews kind="cabin" />
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-8 md:grid-cols-2 md:px-6 md:pb-12">
        <GoogleReviewCard kind="cabin" />
        <GoogleReviewCard kind="tours" />
      </section>

      <section className="bg-clay text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2 md:px-6 md:py-16">
          <img
            src="/photos/16-zonsondergang.jpg"
            alt={photos[15].alt[lang]}
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-[0_18px_40px_rgba(0,0,0,0.2)]"
          />
          <div>
            <h2 className="font-heading text-4xl leading-tight sm:text-5xl">{t.homeCta.title}</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-white/90">{t.homeCta.body}</p>
            <Link
              href="/reservar"
              className="mt-6 inline-flex h-12 items-center rounded-full bg-white px-6 text-sm font-medium text-ink hover:bg-white/90"
            >
              {t.homeCta.button}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
