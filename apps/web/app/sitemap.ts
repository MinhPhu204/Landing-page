import { MetadataRoute } from "next"
import { getSanityClient } from "@/sanity/client"

// Base URL detection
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

interface SanitySitemapPost {
  slug: string
  language: string | null
  translationKey: string | null
  _updatedAt: string
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getBaseUrl()
  const locales = ["en", "vi"]

  // Static routes to index
  const staticPaths = [
    "",
    "/about",
    "/terms",
    "/solutions",
    "/news",
    "/solutions/finance",
    "/solutions/hr",
    "/solutions/supply-chain",
    "/solutions/crm",
    "/solutions/manufacturing",
    "/solutions/project-management",
    "/solutions/procurement",
  ]

  const sitemapEntries: MetadataRoute.Sitemap = []

  // 1. Generate entries for static routes
  for (const path of staticPaths) {
    // Generate alternates
    const alternatesLanguages: Record<string, string> = {}
    for (const locale of locales) {
      alternatesLanguages[locale] = `${siteUrl}/${locale}${path}`
    }
    // Google recommends x-default to be the default fallback language version
    alternatesLanguages["x-default"] = `${siteUrl}/en${path}`

    for (const locale of locales) {
      sitemapEntries.push({
        url: `${siteUrl}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "daily" : "weekly",
        priority: path === "" ? 1.0 : path.startsWith("/solutions/") ? 0.8 : 0.7,
        alternates: {
          languages: alternatesLanguages,
        },
      })
    }
  }

  // 2. Generate entries for dynamic news posts from Sanity CMS
  try {
    const sanity = getSanityClient()
    if (sanity) {
      const posts = await sanity.fetch<SanitySitemapPost[]>(
        `*[_type == "post" && defined(slug.current)] {
          "slug": slug.current,
          language,
          translationKey,
          _updatedAt
        }`
      )

      if (posts && posts.length > 0) {
        // Group posts by translationKey to map alternates
        const postsByTranslationKey: Record<string, SanitySitemapPost[]> = {}
        const standalonePosts: SanitySitemapPost[] = []

        for (const post of posts) {
          if (post.translationKey) {
            const key = post.translationKey
            if (!postsByTranslationKey[key]) {
              postsByTranslationKey[key] = []
            }
            postsByTranslationKey[key]!.push(post)
          } else {
            standalonePosts.push(post)
          }
        }

        // Add grouped posts with correct translation alternates
        for (const key of Object.keys(postsByTranslationKey)) {
          const group = postsByTranslationKey[key]!
          const alternatesLanguages: Record<string, string> = {}

          // Map each locale in the translation group
          for (const post of group) {
            const lang = post.language || "en"
            alternatesLanguages[lang] = `${siteUrl}/${lang}/news/${post.slug}`
          }

          // Use the English post as x-default if it exists, otherwise use the first one
          const enPost = group.find((p) => p.language === "en") || group[0]
          if (enPost) {
            alternatesLanguages["x-default"] = `${siteUrl}/en/news/${enPost.slug}`
          }

          // Push entry for each post in the group
          for (const post of group) {
            const lang = post.language || "en"
            sitemapEntries.push({
              url: `${siteUrl}/${lang}/news/${post.slug}`,
              lastModified: new Date(post._updatedAt),
              changeFrequency: "weekly",
              priority: 0.6,
              alternates: {
                languages: alternatesLanguages,
              },
            })
          }
        }

        // Add standalone posts (no translationKey)
        for (const post of standalonePosts) {
          const lang = post.language || "en"
          const alternatesLanguages: Record<string, string> = {
            [lang]: `${siteUrl}/${lang}/news/${post.slug}`,
            "x-default": `${siteUrl}/${lang}/news/${post.slug}`,
          }

          sitemapEntries.push({
            url: `${siteUrl}/${lang}/news/${post.slug}`,
            lastModified: new Date(post._updatedAt),
            changeFrequency: "weekly",
            priority: 0.6,
            alternates: {
              languages: alternatesLanguages,
            },
          })
        }
      }
    }
  } catch (error) {
    console.error("Error generating dynamic sitemap from Sanity:", error)
    // Non-blocking fallback: sitemap still returns static pages
  }

  return sitemapEntries
}
