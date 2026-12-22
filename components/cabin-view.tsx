"use client"

import Link from "next/link"
import { Gallery } from "@/components/gallery"
import { GoogleReviewCard } from "@/components/google-review"
import { GoogleReviews } from "@/components/google-reviews"
import { useI18n } from "@/components/language"
import { photos } from "@/lib/photos"

export function CabinView() {
  const { t, lang } = useI18n()

  return (
    <article className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <p className="text-sm tracking-[0.16em] text-moss uppercase">{t.cabin.eyebrow}</p>
      <h1 className="mt-3 max-w-3xl font-heading text-4xl leading-tight text-ink sm:text-6xl">
        {t.cabin.title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed">{t.cabin.lead}</p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-3">
        {t.pull.map((item) => (
          <li key={item.label} className="rounded-2xl bg-sand px-4 py-3">
            <p className="font-heading text-3xl text-clay">{item.value}</p>
            <p className="mt-1 text-sm text-foreground/80">{item.label}</p>
          </li>
        ))}
      </ul>

      <div className="mt-10 grid gap-3 md:grid-cols-3">
        <img
          src="/photos/05-veranda.jpg"
          alt={photos[4].alt[lang]}
          className="h-72 w-full rounded-2xl object-cover md:col-span-2 md:h-[28rem]"
        />
        <div className="grid gap-3 md:h-[28rem] md:grid-rows-2">
          <img
            src="/photos/02-bed.jpg"
            alt={photos[1].alt[lang]}
            className="h-36 w-full rounded-2xl object-cover md:h-full"
          />
          <img
            src="/photos/08-tuin.jpg"
            alt={photos[7].alt[lang]}
            className="h-36 w-full rounded-2xl object-cover md:h-full"
          />
        </div>
      </div>

      <div className="mt-14 grid gap-10 md:grid-cols-3">
        <section>
          <h2 className="font-heading text-2xl text-ink">{t.cabin.sleepTitle}</h2>
          <p className="mt-3 leading-relaxed text-foreground/80">{t.cabin.sleepBody}</p>
        </section>
        <section>
          <h2 className="font-heading text-2xl text-ink">{t.cabin.kitchenTitle}</h2>
          <p className="mt-3 leading-relaxed text-foreground/80">{t.cabin.kitchenBody}</p>
        </section>
        <section>
          <h2 className="font-heading text-2xl text-ink">{t.cabin.outsideTitle}</h2>
          <p className="mt-3 leading-relaxed text-foreground/80">{t.cabin.outsideBody}</p>
        </section>
      </div>

      <section id="fotos" className="mt-16 scroll-mt-24">
        <h2 className="font-heading text-4xl text-ink">{t.gallery.title}</h2>
        <p className="mt-3 max-w-2xl text-foreground/80">{t.gallery.lead}</p>
        <div className="mt-6">
          <Gallery />
        </div>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-heading text-3xl text-ink">{t.cabin.rulesTitle}</h2>
          <ul className="mt-4 space-y-2">
            {t.cabin.rules.map((rule) => (
              <li key={rule} className="border-b border-border py-2 leading-relaxed">
                {rule}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-heading text-3xl text-ink">{t.cabin.practicalTitle}</h2>
          <dl className="mt-4">
            {t.cabin.practical.map((row) => (
              <div key={row.label} className="grid grid-cols-[8rem_1fr] gap-3 border-b border-border py-3">
                <dt className="text-sm text-muted-foreground">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/reservar"
            className="mt-6 inline-flex h-12 items-center rounded-full bg-clay px-6 text-sm font-medium text-white shadow-[0_10px_24px_rgba(180,90,40,0.35)] hover:bg-clay/90"
          >
            {t.hero.primary}
          </Link>
        </div>
      </section>

      <div className="mt-16">
        <GoogleReviews kind="cabin" />
      </div>
      <div className="mt-10">
        <GoogleReviewCard kind="cabin" />
      </div>
    </article>
  )
}
