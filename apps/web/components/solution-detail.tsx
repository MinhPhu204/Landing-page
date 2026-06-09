"use client"

import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Coins,
  Package,
  Headset,
  Users,
  Factory,
  FolderKanban,
  ShoppingCart,
  AlertCircle,
  Quote,
  ArrowRight,
  PhoneCall,
} from "lucide-react"
import type { ComponentProps } from "react"

type Href = ComponentProps<typeof Link>["href"]

interface SolutionDetailProps {
  namespace: string
}

const ALL_SOLUTIONS = [
  {
    id: "finance",
    href: "/solutions/finance",
    icon: Coins,
    tKey: "FinanceSolution",
  },
  { id: "crm", href: "/solutions/crm", icon: Headset, tKey: "CRMSolution" },
  { id: "hr", href: "/solutions/hr", icon: Users, tKey: "HRSolution" },
  {
    id: "supply-chain",
    href: "/solutions/supply-chain",
    icon: Package,
    tKey: "SupplyChainSolution",
  },
  {
    id: "manufacturing",
    href: "/solutions/manufacturing",
    icon: Factory,
    tKey: "ManufacturingSolution",
  },
  {
    id: "project-management",
    href: "/solutions/project-management",
    icon: FolderKanban,
    tKey: "ProjectSolution",
  },
  {
    id: "procurement",
    href: "/solutions/procurement",
    icon: ShoppingCart,
    tKey: "ProcurementSolution",
  },
]

function SidebarItem({
  sol,
  currentNamespace,
}: {
  sol: (typeof ALL_SOLUTIONS)[0]
  currentNamespace: string
}) {
  const t = useTranslations(sol.tKey)
  const isCurrent = currentNamespace === sol.tKey

  return (
    <Link
      href={sol.href as unknown as Href}
      className={`group flex items-center justify-between rounded-xl border p-3 transition-all ${
        isCurrent
          ? "border-primary bg-primary/10 shadow-[0_0_15px_hsl(var(--primary)/0.15)]"
          : "border-transparent bg-muted/50 hover:border-primary/30 hover:bg-primary/5"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg ${
            isCurrent
              ? "bg-primary text-primary-foreground"
              : "bg-background text-muted-foreground group-hover:text-primary"
          } transition-colors`}
        >
          <sol.icon size={20} />
        </div>
        <span
          className={`text-sm font-semibold ${
            isCurrent
              ? "text-primary"
              : "text-foreground group-hover:text-primary"
          } transition-colors`}
        >
          {t("title")}
        </span>
      </div>
      <ChevronRight
        size={16}
        className={`transition-transform group-hover:translate-x-1 ${
          isCurrent
            ? "text-primary"
            : "text-muted-foreground group-hover:text-primary"
        }`}
      />
    </Link>
  )
}

export function SolutionDetail({ namespace }: SolutionDetailProps) {
  const t = useTranslations(namespace)

  const currentSolution =
    ALL_SOLUTIONS.find((s) => s.tKey === namespace) ?? ALL_SOLUTIONS[0]!
  const Icon = currentSolution.icon

  return (
    <div className="mx-auto max-w-7xl px-6 pt-12 pb-24 md:pt-16 md:pb-32">
      {/* Back link */}
      <Link
        href={"/solutions" as unknown as Href}
        className="group mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-4 py-2 text-sm font-medium text-muted-foreground backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_15px_hsl(var(--primary)/0.2)]"
      >
        <ArrowLeft
          size={16}
          className="transition-transform group-hover:-translate-x-1"
        />
        {t("back")}
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* ── MAIN CONTENT ─────────────────────────────────────────────── */}
        <div className="flex flex-col gap-10 lg:col-span-9">
          {/* 1. Hero */}
          <section>
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-[0_0_30px_hsl(var(--primary)/0.2)]">
              <Icon size={32} strokeWidth={1.5} />
            </div>
            <h1 className="mb-6 text-3xl leading-snug font-bold tracking-normal text-foreground md:text-4xl">
              {t("heroTitle")}
            </h1>
            <p className="mb-6 text-base leading-relaxed text-muted-foreground">
              {t("heroDesc")}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={"/#dang-ky" as unknown as Href}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                {t("ctaConsult")} <ArrowRight size={14} />
              </Link>
            </div>
          </section>

          {/* 2. Pain Points */}
          <section className="rounded-2xl border border-border bg-muted/30 p-6 md:p-8">
            <div className="mb-4 flex items-center gap-2 text-primary">
              <AlertCircle size={20} />
              <h2 className="text-lg font-bold">{t("painTitle")}</h2>
            </div>
            <p className="leading-relaxed text-muted-foreground">
              {t("painBody")}
            </p>
          </section>

          {/* 3. Features */}
          <section>
            <h2 className="mb-6 text-2xl font-bold text-foreground">
              {t("featuresTitle")}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
              {([1, 2, 3] as const).map((i) => (
                <div
                  key={i}
                  className="group rounded-2xl border border-border bg-background p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_6px_24px_hsl(var(--primary)/0.1)]"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <CheckCircle2 size={20} />
                  </div>
                  <h3 className="mb-2 text-base font-bold text-foreground">
                    {t(`feature${i}`)}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t(`feature${i}_desc`)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Social Proof */}
          <section className="relative overflow-hidden rounded-2xl border border-primary/20 bg-linear-to-br from-primary/5 via-background to-primary/5 p-8">
            <Quote className="absolute top-6 right-6 h-12 w-12 text-primary/10" />
            <p className="mb-6 text-base leading-relaxed text-foreground italic">
              &ldquo;{t("testimonialQuote")}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                {t("testimonialAuthor").charAt(0)}
              </div>
              <span className="font-semibold text-foreground">
                {t("testimonialAuthor")}
              </span>
            </div>
          </section>

          {/* 5. Footer CTA */}
          <section className="rounded-2xl border border-primary/30 bg-primary/5 p-8 text-center">
            <PhoneCall className="mx-auto mb-4 h-10 w-10 text-primary" />
            <p className="mb-6 text-base font-medium text-foreground">
              {t("footerCta")}
            </p>
            <Link
              href={"/#dang-ky" as unknown as Href}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              {t("ctaConsult")} <ArrowRight size={14} />
            </Link>
          </section>
        </div>

        {/* ── SIDEBAR ──────────────────────────────────────────────────── */}
        <div className="lg:col-span-3">
          <div className="rounded-3xl border border-border bg-background/50 p-6 shadow-sm lg:sticky lg:top-24">
            <h3 className="mb-4 text-base font-bold text-foreground">
              {t("sidebarTitle")}
            </h3>
            <div className="flex flex-col gap-3">
              {ALL_SOLUTIONS.map((sol) => (
                <SidebarItem
                  key={sol.id}
                  sol={sol}
                  currentNamespace={namespace}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
