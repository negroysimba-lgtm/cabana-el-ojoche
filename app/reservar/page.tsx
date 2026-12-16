import type { Metadata } from "next"
import { RequestForm } from "@/components/request-form"

export const metadata: Metadata = {
  title: "Contacto · Cabaña y tours en Balgüe, Ometepe",
  description:
    "Pide noches en Cabaña El Ojoche o pregunta por tours y scooter en Balgüe. Junior responde en persona.",
}

export default function RequestPage() {
  return <RequestForm />
}
