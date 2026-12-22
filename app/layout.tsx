import type { Metadata, Viewport } from "next"
import { Fraunces, Outfit } from "next/font/google"
import { LanguageProvider } from "@/components/language"
import { SiteShell } from "@/components/site-shell"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cabana-el-ojoche.com"),
  title: "Cabaña El Ojoche · Hospedaje en Balgüe, Ometepe",
  description:
    "Hospedaje en Balgüe, Isla de Ometepe. Cabaña para dos con cocina, jardín y porche. Cabin in Balgüe. Reserva directo con Junior.",
  openGraph: {
    title: "Cabaña El Ojoche · Balgüe, Ometepe",
    description:
      "Hospedaje en Balgüe, entre el volcán Maderas y el lago. Cocina, jardín y porche.",
    images: [
      {
        url: "/photos/01-cabana.jpg",
        width: 684,
        height: 900,
        alt: "Cabaña El Ojoche in Balgüe",
      },
    ],
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <LanguageProvider>
          <SiteShell>{children}</SiteShell>
        </LanguageProvider>
      </body>
    </html>
  )
}
