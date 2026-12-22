import type { MetadataRoute } from "next"

const site = "https://www.cabana-el-ojoche.com"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/cabana-balgue", "/balgue", "/tours-ometepe", "/reservar"].map(
    (path) => ({
      url: `${site}${path}`,
      changeFrequency: "monthly",
      priority: path === "" ? 1 : 0.7,
    })
  )
}
