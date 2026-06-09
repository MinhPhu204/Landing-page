import { getTranslations } from "next-intl/server"
import { ArrowRight } from "lucide-react"
import { Link } from "@/i18n/navigation"
import LoadingImage from "./loading-image"
import { getSanityClient } from "@/sanity/client"

interface SanityPost {
  _id: string
  title: string
  slug: { current: string }
  excerpt: string
  category: string | null
  mainImage: string | null
  _createdAt: string
}

export default async function LatestNews({ locale }: { locale?: string }) {
  const t = await getTranslations("LatestNews")

  const sanity = getSanityClient()
  const postsFromSanity = sanity
    ? await sanity.fetch<SanityPost[]>(
        `
    *[_type == "post" && (language == $locale || !defined(language))] | order(_createdAt desc)[0...3] {
      _id,
      title,
      slug,
      excerpt,
      "category": category->title,
      "mainImage": mainImage.asset->url,
      _createdAt
    }
  `,
        { locale: locale || "vi" }
      )
    : []

  const defaultImage =
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80"

  return (
    <section className="bg-muted/30 py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold tracking-widest text-primary uppercase">
              {t("subtitle")}
            </p>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
              {t("title")}{" "}
              <span className="text-primary">{t("titleHighlight")}</span>
            </h2>
          </div>
          <Link
            href="/news"
            className="group flex items-center gap-2 text-sm font-bold text-primary"
          >
            {t("readMore")}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {postsFromSanity.map((post) => (
            <Link
              key={post._id}
              href={{
                pathname: "/news/[slug]",
                params: { slug: post.slug.current },
              }}
              className="group block h-full"
            >
              <div className="h-full overflow-hidden rounded-2xl border border-primary/25 bg-background transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl">
                <div className="relative h-48 w-full overflow-hidden">
                  <LoadingImage
                    src={post.mainImage || defaultImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {post.category && (
                    <span className="absolute top-3 left-3 rounded-full border border-primary/30 bg-background/80 px-2.5 py-0.5 text-[10px] font-semibold text-primary backdrop-blur-sm">
                      {post.category}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="mb-3 line-clamp-2 text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
