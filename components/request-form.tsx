"use client"

import { useEffect, useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useI18n } from "@/components/language"
import { activityLabel } from "@/lib/email"
import {
  ACTIVITY_IDS,
  formatStayDate,
  loadRequests,
  nightLabel,
  nightsBetween,
  saveRequests,
  todayInManagua,
  type ActivityId,
  type ContactRequest,
  type RequestKind,
} from "@/lib/requests"

const arrivalTimes = [
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
]

type FieldErrors = {
  name?: string
  email?: string
  dates?: string
  arrival?: string
  rules?: string
  activity?: string
  date?: string
  question?: string
}

const fieldClass =
  "h-12 w-full rounded-lg border border-input bg-card px-3 text-base md:h-11 md:text-sm"

export function RequestForm() {
  const { t, lang } = useI18n()
  const formId = useId()
  const [today, setToday] = useState("")
  const [kind, setKind] = useState<RequestKind>("stay")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState<1 | 2>(2)
  const [arrival, setArrival] = useState("")
  const [pets, setPets] = useState(false)
  const [note, setNote] = useState("")
  const [rules, setRules] = useState(false)
  const [activity, setActivity] = useState<ActivityId | "">("")
  const [date, setDate] = useState("")
  const [question, setQuestion] = useState("")
  const [errors, setErrors] = useState<FieldErrors>({})
  const [requests, setRequests] = useState<ContactRequest[]>([])
  const [loaded, setLoaded] = useState(false)
  const [latest, setLatest] = useState<ContactRequest | null>(null)
  const [copied, setCopied] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState<string | null>(null)

  useEffect(() => {
    setToday(todayInManagua())
    setRequests(loadRequests())
    setLoaded(true)
  }, [])

  const nights =
    checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0

  function persist(next: ContactRequest[]) {
    setRequests(next)
    saveRequests(next)
  }

  function buildText(request: ContactRequest) {
    if (request.kind === "activity") {
      return [
        "Cabaña El Ojoche — Balgüe, Ometepe",
        request.name,
        request.email,
        request.phone,
        `${t.form.activity}: ${t.form.activities[request.activity]}`,
        `${t.form.date}: ${formatStayDate(request.date, lang)}`,
        request.question,
      ]
        .filter((line) => line.trim().length > 0)
        .join("\n")
    }

    const stayNights = nightsBetween(request.checkIn, request.checkOut)
    return [
      "Cabaña El Ojoche — Balgüe, Ometepe",
      request.name,
      request.email,
      request.phone,
      `${formatStayDate(request.checkIn, lang)} – ${formatStayDate(request.checkOut, lang)} (${nightLabel(stayNights, lang)})`,
      `${t.form.guests}: ${request.guests}`,
      `${t.form.arrival}: ${request.arrival === "unsure" ? t.form.arrivalUnsure : request.arrival}`,
      request.pets ? t.form.petsYes : t.form.petsNo,
      request.note,
    ]
      .filter((line) => line.trim().length > 0)
      .join("\n")
  }

  function summaryLine(request: ContactRequest) {
    if (request.kind === "activity") {
      return formatStayDate(request.date, lang)
    }
    return `${formatStayDate(request.checkIn, lang)} – ${formatStayDate(request.checkOut, lang)} · ${nightLabel(nightsBetween(request.checkIn, request.checkOut), lang)} · ${request.guests}`
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    const nextErrors: FieldErrors = {}
    const todayValue = today || todayInManagua()

    if (name.trim().length < 2) nextErrors.name = t.form.errors.name
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.form.errors.email
    }

    if (kind === "stay") {
      if (!checkIn || !checkOut) nextErrors.dates = t.form.errors.missing
      else if (checkIn < todayValue) nextErrors.dates = t.form.errors.past
      else if (nightsBetween(checkIn, checkOut) < 1) {
        nextErrors.dates = t.form.errors.dates
      }
      if (!arrival) nextErrors.arrival = t.form.errors.arrival
      if (!rules) nextErrors.rules = t.form.errors.rules
    } else {
      if (!activity) nextErrors.activity = t.form.errors.activity
      if (!date) nextErrors.date = t.form.errors.date
      else if (date < todayValue) nextErrors.date = t.form.errors.past
      if (question.trim().length < 5) nextErrors.question = t.form.errors.question
    }

    setErrors(nextErrors)
    setSendError(null)
    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => {
        const first = document.querySelector<HTMLElement>(
          "[aria-invalid='true'], [role='alert']"
        )
        first?.scrollIntoView({ behavior: "smooth", block: "center" })
        first?.focus?.()
      })
      return
    }

    const request: ContactRequest =
      kind === "stay"
        ? {
            kind: "stay",
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            checkIn,
            checkOut,
            guests,
            arrival,
            pets,
            note: note.trim(),
          }
        : {
            kind: "activity",
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            activity: activity as ActivityId,
            date,
            question: question.trim(),
          }

    setSending(true)
    try {
      const response = await fetch("/api/solicitud", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      })
      if (!response.ok) {
        setSendError(t.form.errors.send)
        return
      }
      persist([request, ...requests])
      setLatest(request)
      setCopied(false)
    } catch {
      setSendError(t.form.errors.send)
    } finally {
      setSending(false)
    }
  }

  async function copyLatest() {
    if (!latest) return
    const text = buildText(latest)
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const area = document.createElement("textarea")
      area.value = text
      document.body.appendChild(area)
      area.select()
      document.execCommand("copy")
      area.remove()
    }
    setCopied(true)
  }

  const asideItems = kind === "stay" ? t.form.aside : t.form.asideActivity

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 pb-10 md:px-6 md:py-16">
      <p className="text-sm tracking-[0.16em] text-moss uppercase">{t.form.eyebrow}</p>
      <h1 className="mt-3 max-w-3xl font-heading text-4xl leading-tight text-ink sm:text-6xl">
        {t.form.title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed md:mt-5 md:text-lg">
        {t.form.lead}
      </p>

      <ol className="mt-8 hidden gap-3 md:grid md:grid-cols-3">
        {t.steps.map((step, index) => (
          <li key={step.title} className="rounded-2xl bg-sand px-4 py-4">
            <p className="font-heading text-3xl text-clay">{index + 1}</p>
            <p className="mt-1 font-medium text-ink">{step.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-foreground/75">{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid items-start gap-6 lg:mt-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
        <aside className="order-2 overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10 lg:order-1">
          <img
            src={kind === "activity" ? "/photos/tours-el-ojoche.jpg" : "/photos/05-veranda.jpg"}
            alt=""
            className="hidden h-56 w-full object-cover object-top sm:block"
          />
          <div className="p-4 sm:p-5">
            <p className="font-heading text-xl text-ink sm:text-2xl">
              {kind === "stay" ? t.form.price : t.form.priceActivity}
            </p>
            <h2 className="mt-3 font-heading text-lg sm:mt-4 sm:text-xl">
              {t.form.asideTitle}
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/80">
              {asideItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {kind === "stay" && nights > 0 ? (
              <p className="mt-4 text-sm text-moss">{nightLabel(nights, lang)}</p>
            ) : null}
          </div>
        </aside>

        {latest ? (
          <section
            className="order-1 rounded-2xl bg-sand/80 p-5 sm:p-6 lg:order-2"
            aria-live="polite"
          >
            <h2 className="font-heading text-3xl text-ink">{t.form.successTitle}</h2>
            <p className="mt-3 leading-relaxed">{t.form.successBody}</p>
            <pre className="mt-5 overflow-x-auto rounded-xl bg-card p-4 text-sm whitespace-pre-wrap">
              {buildText(latest)}
            </pre>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button type="button" className="h-11 px-4" onClick={copyLatest}>
                {copied ? t.form.copied : t.form.copy}
              </Button>
              <a
                className="inline-flex h-11 items-center rounded-lg border border-border bg-card px-4 text-sm"
                href={`mailto:?subject=${encodeURIComponent("Cabaña El Ojoche")}&body=${encodeURIComponent(buildText(latest))}`}
              >
                {t.form.mail}
              </a>
              <Button
                type="button"
                variant="outline"
                className="h-11 px-4"
                onClick={() => setLatest(null)}
              >
                {t.form.another}
              </Button>
            </div>
          </section>
        ) : (
          <form
            onSubmit={onSubmit}
            noValidate
            className="order-1 grid gap-4 lg:order-2"
          >
            <fieldset className="grid gap-2">
              <legend className="text-sm font-medium">{t.form.kindLabel}</legend>
              <label
                className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-4 py-3.5 ring-1 ${
                  kind === "stay"
                    ? "bg-sand ring-ink/20"
                    : "bg-sand/70 ring-transparent"
                }`}
              >
                <input
                  type="radio"
                  name={`${formId}-kind`}
                  className="size-5 shrink-0 accent-[var(--primary)]"
                  checked={kind === "stay"}
                  onChange={() => setKind("stay")}
                />
                <span className="text-base leading-snug md:text-sm">
                  {t.form.kindStay}
                </span>
              </label>
              <label
                className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-4 py-3.5 ring-1 ${
                  kind === "activity"
                    ? "bg-sand ring-ink/20"
                    : "bg-sand/70 ring-transparent"
                }`}
              >
                <input
                  type="radio"
                  name={`${formId}-kind`}
                  className="size-5 shrink-0 accent-[var(--primary)]"
                  checked={kind === "activity"}
                  onChange={() => setKind("activity")}
                />
                <span className="text-base leading-snug md:text-sm">
                  {t.form.kindActivity}
                </span>
              </label>
            </fieldset>

            <Field label={t.form.name} error={errors.name} htmlFor={`${formId}-name`}>
              <Input
                id={`${formId}-name`}
                className={fieldClass}
                value={name}
                autoComplete="name"
                autoCapitalize="words"
                enterKeyHint="next"
                aria-invalid={errors.name ? true : undefined}
                onChange={(event) => setName(event.target.value)}
              />
            </Field>
            <Field label={t.form.email} error={errors.email} htmlFor={`${formId}-email`}>
              <Input
                id={`${formId}-email`}
                type="email"
                inputMode="email"
                className={fieldClass}
                value={email}
                autoComplete="email"
                enterKeyHint="next"
                aria-invalid={errors.email ? true : undefined}
                onChange={(event) => setEmail(event.target.value)}
              />
            </Field>
            <Field
              label={t.form.phone}
              hint={t.form.phoneHint}
              htmlFor={`${formId}-phone`}
            >
              <Input
                id={`${formId}-phone`}
                type="tel"
                inputMode="tel"
                className={fieldClass}
                value={phone}
                autoComplete="tel"
                enterKeyHint="next"
                onChange={(event) => setPhone(event.target.value)}
              />
            </Field>

            {kind === "stay" ? (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t.form.checkIn} error={errors.dates} htmlFor={`${formId}-in`}>
                    <Input
                      id={`${formId}-in`}
                      type="date"
                      min={today || undefined}
                      className={fieldClass}
                      value={checkIn}
                      aria-invalid={errors.dates ? true : undefined}
                      onChange={(event) => setCheckIn(event.target.value)}
                    />
                  </Field>
                  <Field label={t.form.checkOut} htmlFor={`${formId}-out`}>
                    <Input
                      id={`${formId}-out`}
                      type="date"
                      min={checkIn || today || undefined}
                      className={fieldClass}
                      value={checkOut}
                      onChange={(event) => setCheckOut(event.target.value)}
                    />
                  </Field>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t.form.guests} htmlFor={`${formId}-guests`}>
                    <select
                      id={`${formId}-guests`}
                      className={fieldClass}
                      value={guests}
                      onChange={(event) =>
                        setGuests(event.target.value === "1" ? 1 : 2)
                      }
                    >
                      <option value={1}>{t.form.guestOne}</option>
                      <option value={2}>{t.form.guestTwo}</option>
                    </select>
                  </Field>
                  <Field
                    label={t.form.arrival}
                    error={errors.arrival}
                    htmlFor={`${formId}-arrival`}
                  >
                    <select
                      id={`${formId}-arrival`}
                      className={fieldClass}
                      value={arrival}
                      aria-invalid={errors.arrival ? true : undefined}
                      onChange={(event) => setArrival(event.target.value)}
                    >
                      <option value="">{t.form.arrivalUnset}</option>
                      {arrivalTimes.map((time) => (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      ))}
                      <option value="unsure">{t.form.arrivalUnsure}</option>
                    </select>
                  </Field>
                </div>
                <label className="flex min-h-11 items-center gap-3 text-base md:text-sm">
                  <input
                    type="checkbox"
                    className="size-5 shrink-0 accent-[var(--primary)]"
                    checked={pets}
                    onChange={(event) => setPets(event.target.checked)}
                  />
                  <span>{t.form.pets}</span>
                </label>
                <Field label={t.form.note} hint={t.form.noteHint} htmlFor={`${formId}-note`}>
                  <Textarea
                    id={`${formId}-note`}
                    value={note}
                    className="min-h-28 bg-card px-3 py-3 text-base md:py-2 md:text-sm"
                    onChange={(event) => setNote(event.target.value)}
                  />
                </Field>
                <div>
                  <label className="flex min-h-11 items-start gap-3 text-base md:text-sm">
                    <input
                      type="checkbox"
                      className="mt-0.5 size-5 shrink-0 accent-[var(--primary)]"
                      checked={rules}
                      aria-invalid={errors.rules ? true : undefined}
                      onChange={(event) => setRules(event.target.checked)}
                    />
                    <span>{t.form.rules}</span>
                  </label>
                  {errors.rules ? (
                    <p className="mt-1 text-sm text-destructive" role="alert">
                      {errors.rules}
                    </p>
                  ) : null}
                </div>
              </>
            ) : (
              <>
                <Field
                  label={t.form.activity}
                  error={errors.activity}
                  htmlFor={`${formId}-activity`}
                >
                  <select
                    id={`${formId}-activity`}
                    className={fieldClass}
                    value={activity}
                    aria-invalid={errors.activity ? true : undefined}
                    onChange={(event) =>
                      setActivity(event.target.value as ActivityId | "")
                    }
                  >
                    <option value="">{t.form.activityUnset}</option>
                    {ACTIVITY_IDS.map((id) => (
                      <option key={id} value={id}>
                        {t.form.activities[id]}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={t.form.date} error={errors.date} htmlFor={`${formId}-date`}>
                  <Input
                    id={`${formId}-date`}
                    type="date"
                    min={today || undefined}
                    className={fieldClass}
                    value={date}
                    aria-invalid={errors.date ? true : undefined}
                    onChange={(event) => setDate(event.target.value)}
                  />
                </Field>
                <Field
                  label={t.form.question}
                  hint={t.form.questionHint}
                  error={errors.question}
                  htmlFor={`${formId}-question`}
                >
                  <Textarea
                    id={`${formId}-question`}
                    value={question}
                    className="min-h-32 bg-card px-3 py-3 text-base md:min-h-28 md:py-2 md:text-sm"
                    aria-invalid={errors.question ? true : undefined}
                    onChange={(event) => setQuestion(event.target.value)}
                  />
                </Field>
              </>
            )}

            {sendError ? (
              <p className="text-sm text-destructive" role="alert">
                {sendError}
              </p>
            ) : null}
            <div className="sticky bottom-0 z-20 -mx-4 mt-2 border-t border-border/70 bg-background/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:static md:mx-0 md:mt-0 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
              <Button
                type="submit"
                className="h-12 w-full px-6 text-base md:w-auto"
                disabled={sending}
              >
                {sending
                  ? t.form.sending
                  : kind === "stay"
                    ? t.form.submit
                    : t.form.submitActivity}
              </Button>
            </div>
          </form>
        )}
      </div>

      <section className="mt-14">
        <h2 className="font-heading text-2xl text-ink">{t.form.savedTitle}</h2>
        {loaded && requests.length === 0 ? (
          <p className="mt-3 text-muted-foreground">{t.form.savedEmpty}</p>
        ) : null}
        {loaded && requests.length > 0 ? (
          <ul className="mt-4 grid gap-3">
            {requests.map((request) => (
              <li
                key={request.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-xl bg-card p-4 ring-1 ring-foreground/10"
              >
                <div>
                  <p className="font-medium">{request.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {request.kind === "activity"
                      ? `${activityLabel(request.activity, lang)} · `
                      : null}
                    {summaryLine(request)}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    persist(requests.filter((item) => item.id !== request.id))
                  }
                >
                  {t.form.remove}
                </Button>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </article>
  )
}

function Field({
  label,
  hint,
  error,
  htmlFor,
  children,
}: {
  label: string
  hint?: string
  error?: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  )
}
