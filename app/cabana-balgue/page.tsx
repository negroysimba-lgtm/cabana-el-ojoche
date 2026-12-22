import type { Metadata } from "next"
import { BusinessJsonLd } from "@/components/business-jsonld"
import { CabinView } from "@/components/cabin-view"

export const metadata: Metadata = {
  title: "Cabaña en Balgüe, Ometepe · El Ojoche",
  description:
    "Hospedaje en Balgüe, Isla de Ometepe: una habitación, cocina, hamaca y jardín. Cabin in Balgüe. Reserva directo con Junior.",
}

export default function CabinPage() {
  return (
    <>
      <BusinessJsonLd kind="cabin" />
      <CabinView />
    </>
  )
}
