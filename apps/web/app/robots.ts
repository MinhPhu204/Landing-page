import { MetadataRoute } from "next"

const getBaseUrl = (): string => {
  const envUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.SITE_URL
  if (envUrl) {
    return envUrl.replace(/\/$/, "")
  }
  const vercelUrl = process.env.NEXT_PUBLIC_VERCEL_URL
  if (vercelUrl) {
    return `https://${vercelUrl}`
  }
  return "http://localhost:3000"
}

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getBaseUrl()

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/studio/", // Prevent crawlers from indexing the Sanity Studio interface if hosted on the same domain
      ],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
