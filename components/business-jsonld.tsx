const site = "https://www.cabana-el-ojoche.com"

const cabin = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Cabaña El Ojoche",
  url: `${site}/`,
  telephone: "+50587153670",
  image: `${site}/photos/01-cabana.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "FFRH+7M7, NN-226",
    addressLocality: "Balgüe",
    addressRegion: "Rivas",
    addressCountry: "NI",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 11.490481,
    longitude: -85.520737,
  },
  sameAs: [
    "https://maps.google.com/?cid=10333837313534785589",
    "https://www.booking.com/hotel/ni/cabana-el-ojoche.html",
  ],
}

const tours = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Ometepe, volcanos Tours&Adventures .El ojoche.",
  url: `${site}/tours-ometepe`,
  telephone: "+50587153670",
  image: `${site}/photos/tours-el-ojoche.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "FFPM+4H",
    addressLocality: "Balgüe",
    addressRegion: "Rivas",
    addressCountry: "NI",
  },
  sameAs: ["https://maps.google.com/?cid=326895065897134768"],
}

export function BusinessJsonLd({ kind }: { kind: "cabin" | "tours" }) {
  const data = kind === "cabin" ? cabin : tours
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
