import { getTranslations, setRequestLocale } from "next-intl/server"
import { Locale } from "next-intl"
import { Reveal } from "@/components/reveal"
import { StaggerContainer, StaggerItem } from "@/components/stagger-reveal"
import { ServicesShowcase } from "@/components/services-showcase"
import { FeatureCard } from "@/components/feature-card"
import { cn } from "@workspace/ui/lib/utils"
import {
  Coins,
  Users,
  Package,
  Headset,
  Factory,
  FolderKanban,
  ShoppingCart,
  TrendingUp,
  Database,
  ArrowRight,
  Zap,
} from "lucide-react"
import { Link } from "@/i18n/navigation"
import type { ComponentProps } from "react"

type Href = ComponentProps<typeof Link>["href"]

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({
    locale: locale as Locale,
    namespace: "SolutionsPage",
  })
  return {
    title: t("heroTitle"),
    description: t("heroDesc"),
  }
}

const BOTTOM_STATS = [
  {
    valueKey: "stat1Value" as const,
    labelKey: "stat1Label" as const,
    descKey: "stat1Desc" as const,
    Icon: TrendingUp,
  },
  {
    valueKey: "stat2Value" as const,
    labelKey: "stat2Label" as const,
    descKey: "stat2Desc" as const,
    Icon: TrendingUp,
  },
  {
    valueKey: "stat3Value" as const,
    labelKey: "stat3Label" as const,
    descKey: "stat3Desc" as const,
    Icon: Database,
  },
]

export default async function SolutionsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const tCarousel = await getTranslations({ locale, namespace: "Carousel" })
  const tp = await getTranslations({ locale, namespace: "SolutionsPage" })

  const tFinance = await getTranslations({
    locale,
    namespace: "FinanceSolution",
  })
  const tHR = await getTranslations({ locale, namespace: "HRSolution" })
  const tSC = await getTranslations({
    locale,
    namespace: "SupplyChainSolution",
  })
  const tCRM = await getTranslations({ locale, namespace: "CRMSolution" })
  const tMfg = await getTranslations({
    locale,
    namespace: "ManufacturingSolution",
  })
  const tProj = await getTranslations({ locale, namespace: "ProjectSolution" })
  const tProc = await getTranslations({
    locale,
    namespace: "ProcurementSolution",
  })

  const solutionCards = [
    {
      title: tFinance("title"),
      description: tFinance("description"),
      IconBg: Coins,
      IconMain: Coins,
      href: "/solutions/finance" as const,
    },
    {
      title: tHR("title"),
      description: tHR("description"),
      IconBg: Users,
      IconMain: Users,
      href: "/solutions/hr" as const,
    },
    {
      title: tSC("title"),
      description: tSC("description"),
      IconBg: Package,
      IconMain: Package,
      href: "/solutions/supply-chain" as const,
    },
    {
      title: tCRM("title"),
      description: tCRM("description"),
      IconBg: Headset,
      IconMain: Headset,
      href: "/solutions/crm" as const,
    },
    {
      title: tMfg("title"),
      description: tMfg("description"),
      IconBg: Factory,
      IconMain: Factory,
      href: "/solutions/manufacturing" as const,
    },
    {
      title: tProj("title"),
      description: tProj("description"),
      IconBg: FolderKanban,
      IconMain: FolderKanban,
      href: "/solutions/project-management" as const,
    },
    {
      title: tProc("title"),
      description: tProc("description"),
      IconBg: ShoppingCart,
      IconMain: ShoppingCart,
      href: "/solutions/procurement" as const,
    },
  ]

  return (
    <main className="min-h-screen overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-linear-to-br from-background via-background to-primary/5 pt-16 pb-24 md:pt-24">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-primary/8 blur-[130px]" />
          <div className="absolute top-20 -right-20 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[100px]" />
        </div>

        <div className="mx-auto max-w-5xl px-6 text-center">
          <Reveal direction="up" delay={0}>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-primary uppercase">
              <Zap size={12} /> {tp("heroLabel")}
            </span>

            <h1 className="mt-4 text-4xl leading-tight font-extrabold tracking-tight text-foreground md:text-4xl lg:text-5xl">
              {tp("heroTitle")}{" "}
              <span className="text-gradient-gold">
                {tp("heroTitleHighlight")}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {tp("heroDesc")}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={"/#dang-ky" as unknown as Href}
                className="group inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-bold tracking-wider text-primary-foreground uppercase shadow-[0_0_20px_hsl(var(--primary)/0.4)] transition-all hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--primary)/0.6)]"
              >
                {tp("heroCta")}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SOLUTION CARDS ────────────────────────────────────────────────── */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal direction="up" delay={0}>
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                {tp("featuresTitle")}{" "}
                <span className="text-gradient-gold">
                  {tp("featuresTitleHighlight")}
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-8">
            {solutionCards.map((card, i) => {
              return (
                <div
                  key={i}
                  className={cn(
                    "col-span-1",
                    "sm:col-span-1",
                    "md:col-span-1",
                    "lg:col-span-2",
                    i === 6 ? "md:col-start-2 lg:col-start-auto" : "",
                    i === 4 ? "lg:col-start-2" : ""
                  )}
                >
                  <Reveal direction="up" delay={i * 0.08}>
                    <FeatureCard
                      {...card}
                      href={card.href as unknown as Href}
                      ctaText={tCarousel("viewDetails")}
                    />
                  </Reveal>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── SERVICES SHOWCASE ─────────────────────────────────────────── */}
      <Reveal direction="up" delay={0}>
        <ServicesShowcase />
      </Reveal>

      {/* ── BOTTOM STATS ─────────────────────────────────────────────────── */}
      <section className="bg-muted/20 py-14">
        <div className="mx-auto max-w-7xl px-6">
          <StaggerContainer
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
            staggerDelay={0.2}
          >
            {BOTTOM_STATS.map(({ valueKey, labelKey, descKey, Icon }, i) => (
              <StaggerItem key={i}>
                <div className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-background p-5 shadow-xs transition-all hover:border-primary/40 hover:shadow-[0_0_20px_hsl(var(--primary)/0.08)]">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <p className="text-2xl font-extrabold text-primary">
                      {tp(valueKey)}
                    </p>
                    <p className="mt-1 text-sm font-bold text-foreground">
                      {tp(labelKey)}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {tp(descKey)}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </main>
  )
}
