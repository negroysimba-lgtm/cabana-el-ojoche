import type { ActivityId, ContactRequest } from "@/lib/requests"
import { formatStayDate, nightLabel, nightsBetween } from "@/lib/requests"

export const DEFAULT_EMAIL_TO = "negroysimba@gmail.com"
export const DEFAULT_EMAIL_FROM =
  "Cabaña El Ojoche <reservas@cabana-el-ojoche.com>"

const activityLabels: Record<ActivityId, { es: string; en: string }> = {
  volcanoes: { es: "Volcanes", en: "Volcanoes" },
  kayak: { es: "Kayak", en: "Kayak" },
  coffee: { es: "Tour de café", en: "Coffee tour" },
  petroglyphs: { es: "Petroglifos", en: "Petroglyphs" },
  "tierra-colorada": {
    es: "Tierra Colorada y Punta Gorda",
    en: "Tierra Colorada and Punta Gorda",
  },
  scooter: { es: "Scooter", en: "Scooter" },
}

export function activityLabel(id: ActivityId, lang: "es" | "en" = "es") {
  return activityLabels[id][lang]
}

export function buildRequestPlainText(request: ContactRequest) {
  if (request.kind === "activity") {
    const lines = [
      "Cabaña El Ojoche — Consulta de actividad / Activity inquiry",
      "",
      `Nombre / Name: ${request.name}`,
      `Correo / Email: ${request.email}`,
      request.phone ? `Teléfono / Phone: ${request.phone}` : null,
      `Actividad / Activity: ${activityLabel(request.activity, "es")} / ${activityLabel(request.activity, "en")}`,
      `Fecha / Date: ${formatStayDate(request.date, "es")} (${request.date})`,
      `Pregunta / Question:\n${request.question}`,
      "",
      "Esto es una consulta, no una reserva confirmada.",
      "This is an inquiry, not a confirmed booking.",
    ]
    return lines.filter((line) => line !== null).join("\n")
  }

  const nights = nightsBetween(request.checkIn, request.checkOut)
  const arrival =
    request.arrival === "unsure" ? "Todavía no sé / Not sure yet" : request.arrival
  const lines = [
    "Cabaña El Ojoche — Solicitud de estadía / Stay request",
    "",
    `Nombre / Name: ${request.name}`,
    `Correo / Email: ${request.email}`,
    request.phone ? `Teléfono / Phone: ${request.phone}` : null,
    `Llegada / Check-in: ${formatStayDate(request.checkIn, "es")} (${request.checkIn})`,
    `Salida / Check-out: ${formatStayDate(request.checkOut, "es")} (${request.checkOut})`,
    `Noches / Nights: ${nightLabel(nights, "es")}`,
    `Huéspedes / Guests: ${request.guests}`,
    `Hora de llegada / Arrival time: ${arrival}`,
    `Mascota / Pet: ${request.pets ? "Sí / Yes" : "No"}`,
    request.note ? `Mensaje / Note:\n${request.note}` : null,
    "",
    "Esto es una solicitud, no una reserva confirmada.",
    "This is a request, not a confirmed booking.",
  ]
  return lines.filter((line) => line !== null).join("\n")
}

export function buildRequestSubject(request: ContactRequest) {
  if (request.kind === "activity") {
    return `Actividad El Ojoche · ${activityLabel(request.activity, "es")} · ${request.name} · ${request.date}`
  }
  return `Solicitud El Ojoche · ${request.name} · ${request.checkIn} → ${request.checkOut}`
}

export function isCrossSiteWrite(request: Request) {
  const site = request.headers.get("sec-fetch-site")
  return site !== null && site !== "same-origin" && site !== "none"
}
