"use client"

import Link from "next/link"
import { useI18n } from "@/components/language"
import { googleProfiles } from "@/lib/google"
import { photos } from "@/lib/photos"

const mapSrc =
  "https://www.openstreetmap.org/export/embed.html?bbox=-85.532%2C11.484%2C-85.510%2C11.498&layer=mapnik&marker=11.49058%2C-85.52088"
const mapHref =
  "https://www.openstreetmap.org/?mlat=11.49058&mlon=-85.52088#map=16/11.49058/-85.52088"

export function AreaView() {
  const { t, lang } = useI18n()
  const frames = [photos[5], photos[9], photos[17], photos[18]]

  return (
    <article>
      <section className="relative min-h-[70svh] overflow-hidden">
        <img
          src="/photos/06-meer.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
        <div className="relative mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-end px-4 pb-12 md:px-6">
          <p className="text-sm tracking-[0.16em] text-primary-foreground/80 uppercase">
            {t.area.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl leading-tight text-primary-foreground sm:text-6xl">
            {t.area.title}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-primary-foreground/90">{t.area.lead}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2 md:px-6">
        <p className="text-lg leading-relaxed">{t.area.p1}</p>
        <p className="leading-relaxed text-foreground/80">{t.area.p2}</p>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-2 px-4 md:grid-cols-4 md:px-6">
        {frames.map((photo) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt[lang]}
            className="aspect-[3/4] w-full rounded-xl object-cover"
          />
        ))}
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 md:px-6">
        <div>
          <h2 className="font-heading text-3xl text-ink">{t.area.nearTitle}</h2>
          <ul className="mt-4">
            {t.area.near.map((place) => (
              <li key={place.place} className="border-b border-border py-3">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-medium">{place.place}</p>
                  <p className="text-sm text-moss">{place.distance}</p>
                </div>
                <p className="text-sm text-muted-foreground">{place.note}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-heading text-3xl text-ink">{t.area.doTitle}</h2>
          <ul className="mt-4 space-y-3">
            {t.area.doItems.map((item) => (
              <li key={item} className="rounded-xl bg-sand/70 px-4 py-3 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
          <Link href="/tours-ometepe" className="mt-5 inline-block text-sm underline underline-offset-4">
            {t.area.servicesLink}
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
        <h2 className="font-heading text-3xl text-ink">{t.area.mapTitle}</h2>
        <p className="mt-3 max-w-2xl">
          <span className="text-sm text-muted-foreground">{t.area.addressLabel}. </span>
          {t.area.address}
        </p>
        <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-foreground/10">
          <iframe
            title={t.area.mapTitle}
            src={mapSrc}
            className="h-80 w-full border-0 md:h-[420px]"
            loading="lazy"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          <a
            href={mapHref}
            className="inline-block text-sm underline underline-offset-4"
          >
            {t.area.mapLink}
          </a>
          <a
            href={googleProfiles.cabin.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
          >
            {t.google.listing}
          </a>
        </div>
      </section>

      <section className="mt-12 bg-ink text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 md:flex-row md:items-center md:justify-between md:px-6">
          <div>
            <h2 className="font-heading text-3xl">{t.homeCta.title}</h2>
            <p className="mt-3 max-w-xl text-primary-foreground/80">{t.action.hint}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/reservar"
              className="inline-flex h-12 items-center rounded-full bg-clay px-6 text-sm font-medium text-white"
            >
              {t.action.stay}
            </Link>
            <Link
              href="/tours-ometepe"
              className="inline-flex h-12 items-center rounded-full border border-white/30 px-6 text-sm text-white"
            >
              {t.action.tours}
            </Link>
          </div>
        </div>
      </section>
    </article>
  )
}
