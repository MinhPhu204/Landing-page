import { Locale } from "next-intl"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { ArrowRight, Tag } from "lucide-react"
import { Reveal } from "@/components/reveal"
import Image from "next/image"
import { getSanityClient } from "@/sanity/client"

export const dynamic = "force-dynamic"

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({
    locale: locale as Locale,
    namespace: "News",
  })
  return {
    title: t("title"),
    description: t("description"),
  }
}

// Estimate reading time from block content
function estimateReadTime(
  content:
    | { _type: string; children?: { text?: string }[] }[]
    | null
    | undefined
): number {
  if (!content || !Array.isArray(content)) return 1
  const text = content
    .filter((b) => b._type === "block")
    .map((b) => (b.children ?? []).map((c) => c.text ?? "").join(""))
    .join(" ")
  const words = text.trim().split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

// Format date using UTC values to avoid server timezone shift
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

export default async function NewsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const t = await getTranslations({
    locale: locale as Locale,
    namespace: "News",
  })

  interface SanityPost {
    _id: string
    title: string
    slug: { current: string }
    excerpt: string
    category: string | null
    isFeatured?: boolean
    mainImage: string | null
    authorName: string | null
    _createdAt: string
    publishedAt: string | null
    content: { _type: string; children?: { text?: string }[] }[] | null
  }

  const sanity = getSanityClient()
  const [featuredPostsFromSanity, regularPostsFromSanity] = sanity
    ? await Promise.all([
        sanity.fetch<SanityPost[]>(
          `
          *[_type == "post" && (language == $locale || !defined(language)) && isFeatured == true] | order(coalesce(publishedAt, _createdAt) desc) [0...2] {
            _id,
            title,
            slug,
            excerpt,
            "category": category->title,
            isFeatured,
            "mainImage": mainImage.asset->url,
            "authorName": author->name,
            _createdAt,
            publishedAt,
            content
          }
          `,
          { locale },
          { next: { revalidate: 0 } }
        ),
        sanity.fetch<SanityPost[]>(
          `
          *[_type == "post" && (language == $locale || !defined(language)) && (isFeatured == false || !defined(isFeatured))] | order(coalesce(publishedAt, _createdAt) desc) {
            _id,
            title,
            slug,
            excerpt,
            "category": category->title,
            isFeatured,
            "mainImage": mainImage.asset->url,
            "authorName": author->name,
            _createdAt,
            publishedAt,
            content
          }
          `,
          { locale },
          { next: { revalidate: 0 } }
        ),
      ])
    : [[], []]

  const defaultImage =
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80"

  const mapPost = (p: SanityPost) => {
    const displayDate = p.publishedAt || p._createdAt
    return {
      id: p._id,
      title: p.title || "Untitled",
      desc: p.excerpt || "No excerpt available.",
      date: formatDateUTC(displayDate, locale),
      tag: p.category || "News",
      image: p.mainImage || defaultImage,
      slug: p.slug?.current || "",
      isFeatured: p.isFeatured === true,
      readTime: estimateReadTime(p.content),
      content: p.content,
      authorName: p.authorName || null,
      isRealFeatured: false,
    }
  }
  type Post = ReturnType<typeof mapPost>

  const featured = featuredPostsFromSanity.map(mapPost)
  const regular = regularPostsFromSanity.map(mapPost)

  let hero: Post | null = null
  let sidebarFeatured: Post | null = null
  let related: Post[] = []
  let rest: Post[] = []

  if (featured.length >= 2) {
    hero = { ...featured[0]!, isRealFeatured: true }
    sidebarFeatured = { ...featured[1]!, isRealFeatured: true }
    related = regular.slice(0, 3)
    rest = regular.slice(3)
  } else if (featured.length === 1) {
    hero = { ...featured[0]!, isRealFeatured: true }
    sidebarFeatured = { ...regular[0]!, isRealFeatured: false }
    related = regular.slice(1, 4)
    rest = regular.slice(4)
  } else {
    hero = regular.length > 0 ? { ...regular[0]!, isRealFeatured: false } : null
    sidebarFeatured =
      regular.length > 1 ? { ...regular[1]!, isRealFeatured: false } : null
    related = regular.slice(2, 5)
    rest = regular.slice(5)
  }

  if (!hero) {
    return (
      <main className="min-h-screen overflow-x-hidden bg-background pt-16 pb-24 md:pt-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
            {t("title")}
          </h1>
          <p className="text-base text-muted-foreground">
            No posts available yet.
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-background pt-16 pb-24 md:pt-24">
      <div className="mx-auto max-w-7xl px-6">
        {/*Page header*/}
        <Reveal direction="up" delay={0}>
          <div className="mb-12">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {t("description")}
            </p>
          </div>
        </Reveal>

        {/* Two-column layout*/}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* ── LEFT — main content*/}
          <div className="lg:col-span-8">
            {/* Hero / Featured article */}
            <Reveal direction="up" delay={0.05}>
              <article className="group relative mb-10 overflow-hidden rounded-2xl border border-border bg-background transition-shadow hover:shadow-[0_8px_30px_hsl(var(--primary)/0.12)]">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Text */}
                  <div className="flex flex-col justify-center p-8 md:p-10">
                    <div className="mb-3 flex items-center gap-3">
                      {hero.isRealFeatured && (
                        <span className="rounded-full bg-primary px-3 py-1 text-[10px] font-bold tracking-wider text-primary-foreground uppercase shadow-sm">
                          {t("featuredLabel")}
                        </span>
                      )}
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        {hero.tag}
                      </span>
                    </div>

                    <h2 className="mb-4 text-2xl leading-tight font-extrabold tracking-tight text-foreground uppercase transition-colors group-hover:text-primary md:text-3xl">
                      {hero.title}
                    </h2>
                    <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {hero.desc}
                    </p>

                    <Link
                      href={{
                        pathname: "/news/[slug]",
                        params: { slug: hero.slug },
                      }}
                      className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:-translate-y-0.5 hover:brightness-110"
                    >
                      {t("heroCta")} <ArrowRight size={14} />
                    </Link>
                  </div>

                  {/* Image */}
                  <div className="relative h-60 md:h-full">
                    <Image
                      src={hero.image}
                      alt={hero.title}
                      fill
                      priority
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-linear-to-l from-transparent to-background/10" />
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Article grid — only posts not shown elsewhere */}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {rest.map((post, i) => (
                  <Reveal
                    key={post.id}
                    direction="up"
                    delay={i * 0.06}
                    className="h-full"
                  >
                    <Link
                      href={{
                        pathname: "/news/[slug]",
                        params: { slug: post.slug },
                      }}
                      className="block h-full"
                    >
                      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background transition-all hover:-translate-y-1 hover:shadow-[0_6px_24px_hsl(var(--primary)/0.1)]">
                        {/* Image */}
                        <div className="relative h-48 w-full shrink-0 overflow-hidden">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, 50vw"
                          />
                          <div className="absolute inset-0 bg-linear-to-t from-background/70 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                          {/* Tag badge */}
                          <div className="absolute top-3 left-3 flex flex-col gap-1">
                            {post.isFeatured && (
                              <span className="w-fit rounded-full bg-primary px-2 py-0.5 text-[9px] font-bold tracking-wider text-primary-foreground uppercase shadow-sm">
                                {t("featuredLabel")}
                              </span>
                            )}
                            <span className="w-fit rounded-full border border-primary/30 bg-background/80 px-2.5 py-0.5 text-[10px] font-semibold text-primary backdrop-blur-sm">
                              {post.tag}
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex flex-1 flex-col p-5">
                          <p className="mb-2 line-clamp-2 text-base leading-snug font-bold text-foreground transition-colors group-hover:text-primary">
                            {post.title}
                          </p>
                          <p className="mb-4 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                            {post.desc}
                          </p>
                          <div className="mt-auto flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                            {t("readMore")} <ArrowRight size={12} />
                          </div>
                        </div>
                      </article>
                    </Link>
                  </Reveal>
                ))}
              </div>
            )}
          </div>

          {/*RIGHT — Sidebar*/}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 flex flex-col gap-8">
              {/* Featured post (Sidebar) */}
              {sidebarFeatured && (
                <Reveal direction="up" delay={0.1}>
                  <Link
                    href={{
                      pathname: "/news/[slug]",
                      params: { slug: sidebarFeatured.slug },
                    }}
                    className="group block"
                  >
                    <div className="overflow-hidden rounded-2xl border border-border bg-background transition-all hover:shadow-[0_4px_20px_hsl(var(--primary)/0.1)]">
                      <div className="relative h-44 w-full overflow-hidden">
                        <Image
                          src={sidebarFeatured.image}
                          alt={sidebarFeatured.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 400px"
                        />
                        {sidebarFeatured.isRealFeatured && (
                          <span className="absolute top-3 left-3 z-10 rounded-full bg-primary px-3 py-1 text-[10px] font-bold tracking-wider text-primary-foreground uppercase shadow">
                            {t("featuredLabel")}
                          </span>
                        )}
                      </div>
                      <div className="p-5">
                        <p className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
                          <Tag size={10} /> {sidebarFeatured.tag}
                        </p>
                        <p className="mb-2 line-clamp-2 text-sm leading-snug font-bold text-foreground transition-colors group-hover:text-primary">
                          {sidebarFeatured.title}
                        </p>
                        <p className="mb-3 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                          {sidebarFeatured.desc}
                        </p>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              )}

              {/* Related articles list */}
              {related.length > 0 && (
                <Reveal direction="up" delay={0.15}>
                  <div className="rounded-2xl border border-border bg-background p-5">
                    <p className="mb-4 text-sm font-bold tracking-widest text-foreground uppercase">
                      {t("sidebarRelated")}
                    </p>

                    <div className="flex flex-col gap-4">
                      {related.map((post) => (
                        <Link
                          key={post.id}
                          href={{
                            pathname: "/news/[slug]",
                            params: { slug: post.slug },
                          }}
                          className="group block"
                        >
                          <div className="flex items-start gap-3">
                            {/* Thumb */}
                            <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                              <Image
                                src={post.image}
                                alt={post.title}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                sizes="80px"
                              />
                            </div>
                            {/* Text */}
                            <div className="min-w-0 flex-1">
                              <p className="line-clamp-2 text-xs leading-snug font-semibold text-foreground transition-colors group-hover:text-primary">
                                {post.title}
                              </p>
                              <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                                {post.desc}
                              </p>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
