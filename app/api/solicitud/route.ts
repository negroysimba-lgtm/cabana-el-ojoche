import { Resend } from "resend"
import {
  buildRequestPlainText,
  buildRequestSubject,
  DEFAULT_EMAIL_FROM,
  DEFAULT_EMAIL_TO,
  isCrossSiteWrite,
} from "@/lib/email"
import {
  ACTIVITY_IDS,
  type ActivityRequest,
  type ContactRequest,
  type StayRequest,
} from "@/lib/requests"

type Body = Record<string, unknown>

function isDate(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
}

function isValidStay(body: Body): body is StayRequest {
  return (
    body.kind === "stay" &&
    typeof body.id === "string" &&
    typeof body.createdAt === "string" &&
    typeof body.name === "string" &&
    body.name.trim().length >= 2 &&
    typeof body.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim()) &&
    typeof body.phone === "string" &&
    isDate(body.checkIn) &&
    isDate(body.checkOut) &&
    body.checkOut > body.checkIn &&
    (body.guests === 1 || body.guests === 2) &&
    typeof body.arrival === "string" &&
    body.arrival.length > 0 &&
    typeof body.pets === "boolean" &&
    typeof body.note === "string"
  )
}

function isValidActivity(body: Body): body is ActivityRequest {
  return (
    body.kind === "activity" &&
    typeof body.id === "string" &&
    typeof body.createdAt === "string" &&
    typeof body.name === "string" &&
    body.name.trim().length >= 2 &&
    typeof body.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim()) &&
    typeof body.phone === "string" &&
    typeof body.activity === "string" &&
    (ACTIVITY_IDS as readonly string[]).includes(body.activity) &&
    isDate(body.date) &&
    typeof body.question === "string" &&
    body.question.trim().length >= 5
  )
}

export async function POST(request: Request) {
  if (isCrossSiteWrite(request)) {
    return Response.json({ error: "forbidden" }, { status: 403 })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return Response.json({ error: "missing_resend_key" }, { status: 503 })
  }

  let body: Body
  try {
    body = (await request.json()) as Body
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 })
  }

  let contact: ContactRequest
  if (isValidStay(body)) {
    contact = {
      kind: "stay",
      id: body.id,
      createdAt: body.createdAt,
      name: body.name.trim(),
      email: body.email.trim(),
      phone: body.phone.trim(),
      checkIn: body.checkIn,
      checkOut: body.checkOut,
      guests: body.guests,
      arrival: body.arrival,
      pets: body.pets,
      note: body.note.trim(),
    }
  } else if (isValidActivity(body)) {
    contact = {
      kind: "activity",
      id: body.id,
      createdAt: body.createdAt,
      name: body.name.trim(),
      email: body.email.trim(),
      phone: body.phone.trim(),
      activity: body.activity,
      date: body.date,
      question: body.question.trim(),
    }
  } else {
    return Response.json({ error: "invalid_request" }, { status: 400 })
  }

  const to = process.env.EMAIL_TO?.trim() || DEFAULT_EMAIL_TO
  const from = process.env.EMAIL_FROM?.trim() || DEFAULT_EMAIL_FROM
  const replyTo = process.env.EMAIL_REPLY_TO?.trim() || contact.email

  const resend = new Resend(apiKey)
  const { data, error } = await resend.emails.send({
    from,
    to,
    replyTo,
    subject: buildRequestSubject(contact),
    text: buildRequestPlainText(contact),
  })

  if (error) {
    console.error("Resend error", error)
    return Response.json(
      { error: "send_failed", message: error.message },
      { status: 502 }
    )
  }

  return Response.json({ ok: true, id: data?.id ?? null })
}
