import { Resend } from "resend"
import {
  buildRequestPlainText,
  buildRequestSubject,
  DEFAULT_EMAIL_FROM,
  DEFAULT_EMAIL_TO,
  isCrossSiteWrite,
} from "@/lib/email"
import type { StayRequest } from "@/lib/requests"

type Body = Partial<StayRequest>

function isValidRequest(body: Body): body is StayRequest {
  return (
    typeof body.id === "string" &&
    typeof body.createdAt === "string" &&
    typeof body.name === "string" &&
    body.name.trim().length >= 2 &&
    typeof body.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim()) &&
    typeof body.phone === "string" &&
    typeof body.checkIn === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(body.checkIn) &&
    typeof body.checkOut === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(body.checkOut) &&
    body.checkOut > body.checkIn &&
    (body.guests === 1 || body.guests === 2) &&
    typeof body.arrival === "string" &&
    body.arrival.length > 0 &&
    typeof body.pets === "boolean" &&
    typeof body.note === "string"
  )
}

export async function POST(request: Request) {
  if (isCrossSiteWrite(request)) {
    return Response.json({ error: "forbidden" }, { status: 403 })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return Response.json(
      { error: "missing_resend_key" },
      { status: 503 }
    )
  }

  let body: Body
  try {
    body = (await request.json()) as Body
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 })
  }

  if (!isValidRequest(body)) {
    return Response.json({ error: "invalid_request" }, { status: 400 })
  }

  const stay: StayRequest = {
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

  const to = process.env.EMAIL_TO?.trim() || DEFAULT_EMAIL_TO
  const from = process.env.EMAIL_FROM?.trim() || DEFAULT_EMAIL_FROM
  const replyTo =
    process.env.EMAIL_REPLY_TO?.trim() || stay.email

  const resend = new Resend(apiKey)
  const { data, error } = await resend.emails.send({
    from,
    to,
    replyTo,
    subject: buildRequestSubject(stay),
    text: buildRequestPlainText(stay),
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
