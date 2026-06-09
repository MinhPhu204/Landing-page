import { Locale } from "next-intl"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { notFound, permanentRedirect } from "next/navigation"
import Image from "next/image"
import { Link } from "@/i18n/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import {
  PortableText,
  PortableTextBlock,
  PortableTextComponents,
} from "@portabletext/react"
import { PostTranslationRegistrar } from "@/components/post-translation-registrar"
import { getSanityClient } from "@/sanity/client"
import imageUrlBuilder from "@sanity/image-url"

const sanityClient = getSanityClient()
const builder = sanityClient ? imageUrlBuilder(sanityClient) : null

function urlFor(
  source: Parameters<ReturnType<typeof imageUrlBuilder>["image"]>[0]
) {
  return builder ? builder.image(source) : null
}

export const dynamic = "force-dynamic"

interface SanityPost {
  _id: string
  title: string
  slug: { current: string }
  excerpt: string
  content: PortableTextBlock[]
  mainImage: string
  authorName: string | null
  authorImage: string | null
  _createdAt: string
  publishedAt: string | null | undefined
  category: string | null | undefined
  translationKey: string | null | undefined
}

interface RelatedPost {
  _id: string
  title: string
  slug: { current: string }
  excerpt: string
  category: string | null
  mainImage: string | null
  _createdAt: string
  publishedAt: string | null
  content: { _type: string; children?: { text?: string }[] }[] | null
}

async function checkAndRedirectFallback(slug: string, locale: string) {
  const sanity = getSanityClient()
  if (!sanity) return

  const fallbackPost = await sanity.fetch<{
    language: string | null
    translationKey: string | null
  } | null>(
    `*[_type == "post" && slug.current == $slug][0] { language, translationKey }`,
    { slug }
  )

  if (fallbackPost) {
    if (fallbackPost.translationKey) {
      const localizedPost = await sanity.fetch<{ slug: string } | null>(
        `*[_type == "post" && translationKey == $translationKey && language == $locale][0] { "slug": slug.current }`,
        { translationKey: fallbackPost.translationKey, locale }
      )
      if (localizedPost?.slug) {
        permanentRedirect(`/${locale}/news/${localizedPost.slug}`)
      }
    }

    if (fallbackPost.language && fallbackPost.language !== locale) {
      permanentRedirect(`/${fallbackPost.language}/news/${slug}`)
    }
  }
}

// Estimate reading time from block content
function estimateReadTime(
  content:
    | PortableTextBlock[]
    | { _type: string; children?: { text?: string }[] }[]
    | null
    | undefined
): number {
  if (!content || !Array.isArray(content)) return 1
  const text = (content as { _type: string; children?: { text?: string }[] }[])
    .filter((b) => b._type === "block")
    .map((b) => (b.children ?? []).map((c) => c.text ?? "").join(""))
    .join(" ")
  const words = text.trim().split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

// Format date using UTC to avoid server-timezone-shift (e.g. UTC date displayed as +1 day in UTC+7)
function formatDateUTC(isoString: string, locale: string): string {
  const d = new Date(isoString)
  const gmt7Time = new Date(d.getTime() + 7 * 60 * 60 * 1000)

  const dayIndex = gmt7Time.getUTCDay()
  const date = gmt7Time.getUTCDate()
  const month = gmt7Time.getUTCMonth() + 1
  const year = gmt7Time.getUTCFullYear()
  const hours = String(gmt7Time.getUTCHours()).padStart(2, "0")
  const minutes = String(gmt7Time.getUTCMinutes()).padStart(2, "0")

  const viDays = [
    "Chủ nhật",
    "Thứ hai",
    "Thứ ba",
    "Thứ tư",
    "Thứ năm",
    "Thứ sáu",
    "Thứ bảy",
  ]
  const enDays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ]

  if (locale === "vi") {
    const dayName = viDays[dayIndex]
    return `${dayName}, ${date}/${month}/${year}, ${hours}:${minutes} (GMT+7)`
  } else {
    const dayName = enDays[dayIndex]
    return `${dayName}, ${month}/${date}/${year}, ${hours}:${minutes} (GMT+7)`
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>
}) {
  const { slug, locale } = await params
  const sanity = getSanityClient()
  if (!sanity) {
    return { title: "News" }
  }

  const post = await sanity.fetch<Pick<SanityPost, "title" | "excerpt"> | null>(
    `*[_type == "post" && slug.current == $slug && (language == $locale || !defined(language))][0]{ title, excerpt }`,
    { slug, locale }
  )

  if (!post) {
    await checkAndRedirectFallback(slug, locale)
    return { title: "Not Found" }
  }

  return {
    title: post.title,
    description: post.excerpt,
  }
}

const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value || !value.asset) return null

      try {
        const imgUrl = urlFor(value)?.url()
        if (!imgUrl) return null

        return (
          <div className="relative my-8 aspect-video w-full overflow-hidden rounded-2xl border border-border/50 shadow-lg">
            <Image
              src={imgUrl}
              alt={value.alt || "Article Image"}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
            />
            {value.caption && (
              <div className="border-t border-border/50 bg-muted/50 px-4 py-2 text-center text-xs text-muted-foreground italic">
                {value.caption}
              </div>
            )}
          </div>
        )
      } catch (error) {
        console.error("Failed to render sanity image in rich text:", error)
        return null
      }
    },
  },
  block: {
    normal: ({ children }) => (
      <p className="mb-6 leading-relaxed text-muted-foreground">{children}</p>
    ),
    h1: ({ children }) => (
      <h1 className="mt-10 mb-6 text-3xl font-extrabold text-foreground">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="mt-8 mb-4 text-2xl font-bold text-foreground">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-6 mb-4 text-xl font-bold text-foreground">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-4 border-primary pl-4 text-muted-foreground italic">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-6 list-inside list-disc space-y-2 text-muted-foreground">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="mb-6 list-inside list-decimal space-y-2 text-muted-foreground">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => (
      <a
        href={value?.href}
        className="font-medium text-primary hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
  },
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>
}) {
  const { slug, locale } = await params
  setRequestLocale(locale as Locale)

  const t = await getTranslations({
    locale: locale as Locale,
    namespace: "News",
  })

  const sanity = getSanityClient()
  if (!sanity) {
    notFound()
  }

  const post = await sanity.fetch<SanityPost | null>(
    `
    *[_type == "post" && slug.current == $slug && (language == $locale || !defined(language))][0] {
      _id,
      title,
      translationKey,
      "category": category->title,
      "mainImage": mainImage.asset->url,
      "authorName": author->name,
      "authorImage": author->image.asset->url,
      _createdAt,
      publishedAt,
      content,
      excerpt
    }
  `,
    { slug, locale }
  )

  if (!post) {
    await checkAndRedirectFallback(slug, locale)
    notFound()
  }

  // Fetch related posts (same category, exclude current)
  const relatedFromSanity = post.category
    ? await sanity.fetch<RelatedPost[]>(
        `
      *[_type == "post"
        && (language == $locale || !defined(language))
        && category->title == $category
        && slug.current != $slug
      ] | order(coalesce(publishedAt, _createdAt) desc) [0...3] {
        _id,
        title,
        slug,
        excerpt,
        "category": category->title,
        "mainImage": mainImage.asset->url,
        _createdAt,
        publishedAt,
        content
      }
    `,
        { locale, category: post.category, slug }
      )
    : []

  const defaultImage =
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80"
  const imageUrl = post.mainImage || defaultImage
  const displayDate = post.publishedAt || post._createdAt
  const dateStr = formatDateUTC(displayDate, locale)
  const tag = post.category || "News"
  const readTime = estimateReadTime(post.content)

  return (
    <main className="min-h-screen bg-background pt-16 pb-24 md:pt-24">
      {post && (
        <PostTranslationRegistrar
          translationKey={post.translationKey ?? null}
        />
      )}
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-8">
          <Link
            href="/news"
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-secondary/50 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
          >
            <ArrowLeft size={16} /> {t("backHome")}
          </Link>

          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {tag}
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              {dateStr}
            </span>
            <span className="text-sm font-medium text-muted-foreground">•</span>
            <span className="text-sm font-medium text-muted-foreground">
              {t("readTime", { min: readTime })}
            </span>
          </div>

          <h1 className="mb-6 text-4xl leading-tight font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mb-8 text-xl leading-relaxed font-medium text-muted-foreground">
              {post.excerpt}
            </p>
          )}
        </div>

        <div className="relative mb-12 aspect-21/9 w-full overflow-hidden rounded-3xl border border-border/50 shadow-2xl shadow-primary/5">
          <Image
            src={imageUrl}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
            priority
          />
        </div>

        <article className="mx-auto text-lg">
          {post.content ? (
            <>
              <PortableText
                value={post.content}
                components={portableTextComponents}
              />
              {post.authorName && (
                <p className="mt-8 text-right font-bold text-foreground italic md:text-xl">
                  {post.authorName}
                </p>
              )}
            </>
          ) : (
            <p className="text-muted-foreground">No content available.</p>
          )}
        </article>

        {/*Related Posts*/}
        {relatedFromSanity.length > 0 && (
          <div className="mt-16 border-t border-border pt-12">
            <h2 className="mb-8 text-2xl font-extrabold tracking-tight text-foreground">
              {t("relatedPosts")}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {relatedFromSanity.map((rp) => (
                <Link
                  key={rp._id}
                  href={{
                    pathname: "/news/[slug]",
                    params: { slug: rp.slug.current },
                  }}
                  className="group block h-full"
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background transition-all hover:-translate-y-1 hover:shadow-[0_6px_24px_hsl(var(--primary)/0.1)]">
                    {/* Image */}
                    <div className="relative h-36 w-full shrink-0 overflow-hidden">
                      <Image
                        src={rp.mainImage || defaultImage}
                        alt={rp.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                      <span className="absolute top-2 left-2 rounded-full border border-primary/30 bg-background/80 px-2 py-0.5 text-[10px] font-semibold text-primary backdrop-blur-sm">
                        {rp.category || "News"}
                      </span>
                    </div>
                    {/* Content */}
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="mb-2 line-clamp-2 text-sm leading-snug font-bold text-foreground transition-colors group-hover:text-primary">
                        {rp.title}
                      </h3>
                      <p className="mt-1 mb-4 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {rp.excerpt}
                      </p>
                      <div className="mt-auto flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                        {t("readMore")} <ArrowRight size={11} />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
