import { BusinessJsonLd } from "@/components/business-jsonld"
import { HomeView } from "@/components/home-view"

export default function Page() {
  return (
    <>
      <BusinessJsonLd kind="cabin" />
      <HomeView />
    </>
  )
}
