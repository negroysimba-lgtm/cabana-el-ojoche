import type { Lang } from "@/lib/types"

export const STORAGE_KEY = "ojoche-requests-v2"

export const ACTIVITY_IDS = [
  "volcanoes",
  "kayak",
  "coffee",
  "petroglyphs",
  "tierra-colorada",
  "scooter",
] as const

export type ActivityId = (typeof ACTIVITY_IDS)[number]
export type RequestKind = "stay" | "activity"

type ContactBase = {
  id: string
  createdAt: string
  name: string
  email: string
  phone: string
}

export type StayRequest = ContactBase & {
  kind: "stay"
  checkIn: string
  checkOut: string
  guests: 1 | 2
  arrival: string
  pets: boolean
  note: string
}

export type ActivityRequest = ContactBase & {
  kind: "activity"
  activity: ActivityId
  date: string
  question: string
}

export type ContactRequest = StayRequest | ActivityRequest

function isActivityId(value: unknown): value is ActivityId {
  return (
    typeof value === "string" &&
    (ACTIVITY_IDS as readonly string[]).includes(value)
  )
}

function isContactBase(item: Partial<ContactRequest>): boolean {
  return (
    typeof item.id === "string" &&
    typeof item.createdAt === "string" &&
    typeof item.name === "string" &&
    typeof item.email === "string" &&
    typeof item.phone === "string"
  )
}

function isStayRequest(value: unknown): value is StayRequest {
  if (!value || typeof value !== "object") return false
  const item = value as Partial<StayRequest>
  return (
    isContactBase(item) &&
    item.kind === "stay" &&
    typeof item.checkIn === "string" &&
    typeof item.checkOut === "string" &&
    (item.guests === 1 || item.guests === 2) &&
    typeof item.arrival === "string" &&
    typeof item.pets === "boolean" &&
    typeof item.note === "string"
  )
}

function isActivityRequest(value: unknown): value is ActivityRequest {
  if (!value || typeof value !== "object") return false
  const item = value as Partial<ActivityRequest>
  return (
    isContactBase(item) &&
    item.kind === "activity" &&
    isActivityId(item.activity) &&
    typeof item.date === "string" &&
    typeof item.question === "string"
  )
}

export function isContactRequest(value: unknown): value is ContactRequest {
  return isStayRequest(value) || isActivityRequest(value)
}

export function loadRequests(): ContactRequest[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isContactRequest)
  } catch {
    return []
  }
}

export function saveRequests(requests: ContactRequest[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests))
}

export function todayInManagua() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Managua",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date())
}

export function nightsBetween(checkIn: string, checkOut: string) {
  const start = dateUtc(checkIn)
  const end = dateUtc(checkOut)
  if (start === null || end === null) return 0
  return Math.round((end - start) / 86_400_000)
}

function dateUtc(iso: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return null
  return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
}

const locales: Record<Lang, string> = {
  es: "es-NI",
  en: "en-GB",
}

export function formatStayDate(iso: string, lang: Lang) {
  const utc = dateUtc(iso)
  if (utc === null) return iso
  return new Intl.DateTimeFormat(locales[lang], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(utc))
}

export function nightLabel(nights: number, lang: Lang) {
  if (lang === "es") return nights === 1 ? "1 noche" : `${nights} noches`
  return nights === 1 ? "1 night" : `${nights} nights`
}
