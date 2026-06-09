"use client"

import { useState, useCallback, useTransition } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import type { ComponentProps } from "react"
import {
  Code,
  Briefcase,
  Layers,
  CheckCircle2,
  ArrowRight,
  Boxes,
  TrendingUp,
  Clock,
} from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

type Href = ComponentProps<typeof Link>["href"]
type TabId = "finance" | "logistics" | "hr"

interface TabConfig {
  id: TabId
  labelKey: "serviceTabFinance" | "serviceTabLogistics" | "serviceTabHR"
  titleKey: "serviceFinanceTitle" | "serviceLogisticsTitle" | "serviceHRTitle"
  descKey: "serviceFinanceDesc" | "serviceLogisticsDesc" | "serviceHRDesc"
  stat1LabelKey:
    | "serviceFinanceStat1Label"
    | "serviceLogisticsStat1Label"
    | "serviceHRStat1Label"
  stat1ValueKey:
    | "serviceFinanceStat1Value"
    | "serviceLogisticsStat1Value"
    | "serviceHRStat1Value"
  stat2LabelKey:
    | "serviceFinanceStat2Label"
    | "serviceLogisticsStat2Label"
    | "serviceHRStat2Label"
  stat2ValueKey:
    | "serviceFinanceStat2Value"
    | "serviceLogisticsStat2Value"
    | "serviceHRStat2Value"
  stat3LabelKey:
    | "serviceFinanceStat3Label"
    | "serviceLogisticsStat3Label"
    | "serviceHRStat3Label"
  stat3ValueKey:
    | "serviceFinanceStat3Value"
    | "serviceLogisticsStat3Value"
    | "serviceHRStat3Value"
  feature1Key:
    | "serviceFinanceFeature1"
    | "serviceLogisticsFeature1"
    | "serviceHRFeature1"
  feature2Key:
    | "serviceFinanceFeature2"
    | "serviceLogisticsFeature2"
    | "serviceHRFeature2"
  feature3Key:
    | "serviceFinanceFeature3"
    | "serviceLogisticsFeature3"
    | "serviceHRFeature3"
  Icon: typeof Code
  StatIcon1: typeof TrendingUp
  StatIcon2: typeof TrendingUp
  StatIcon3: typeof Clock
  accentColor: string
  accentBg: string
  accentBorder: string
  gradientFrom: string
}

const TABS: TabConfig[] = [
  {
    id: "finance",
    labelKey: "serviceTabFinance",
    titleKey: "serviceFinanceTitle",
    descKey: "serviceFinanceDesc",
    stat1LabelKey: "serviceFinanceStat1Label",
    stat1ValueKey: "serviceFinanceStat1Value",
    stat2LabelKey: "serviceFinanceStat2Label",
    stat2ValueKey: "serviceFinanceStat2Value",
    stat3LabelKey: "serviceFinanceStat3Label",
    stat3ValueKey: "serviceFinanceStat3Value",
    feature1Key: "serviceFinanceFeature1",
    feature2Key: "serviceFinanceFeature2",
    feature3Key: "serviceFinanceFeature3",
    Icon: Code,
    StatIcon1: TrendingUp,
    StatIcon2: Clock,
    StatIcon3: TrendingUp,
    accentColor: "text-amber-600 dark:text-amber-400",
    accentBg: "bg-amber-50 dark:bg-amber-950/40",
    accentBorder: "border-amber-200 dark:border-amber-800/50",
    gradientFrom: "from-amber-500/10",
  },
  {
    id: "logistics",
    labelKey: "serviceTabLogistics",
    titleKey: "serviceLogisticsTitle",
    descKey: "serviceLogisticsDesc",
    stat1LabelKey: "serviceLogisticsStat1Label",
    stat1ValueKey: "serviceLogisticsStat1Value",
    stat2LabelKey: "serviceLogisticsStat2Label",
    stat2ValueKey: "serviceLogisticsStat2Value",
    stat3LabelKey: "serviceLogisticsStat3Label",
    stat3ValueKey: "serviceLogisticsStat3Value",
    feature1Key: "serviceLogisticsFeature1",
    feature2Key: "serviceLogisticsFeature2",
    feature3Key: "serviceLogisticsFeature3",
    Icon: Briefcase,
    StatIcon1: TrendingUp,
    StatIcon2: TrendingUp,
    StatIcon3: Clock,
    accentColor: "text-blue-600 dark:text-blue-400",
    accentBg: "bg-blue-50 dark:bg-blue-950/40",
    accentBorder: "border-blue-200 dark:border-blue-800/50",
    gradientFrom: "from-blue-500/10",
  },
  {
    id: "hr",
    labelKey: "serviceTabHR",
    titleKey: "serviceHRTitle",
    descKey: "serviceHRDesc",
    stat1LabelKey: "serviceHRStat1Label",
    stat1ValueKey: "serviceHRStat1Value",
    stat2LabelKey: "serviceHRStat2Label",
    stat2ValueKey: "serviceHRStat2Value",
    stat3LabelKey: "serviceHRStat3Label",
    stat3ValueKey: "serviceHRStat3Value",
    feature1Key: "serviceHRFeature1",
    feature2Key: "serviceHRFeature2",
    feature3Key: "serviceHRFeature3",
    Icon: Layers,
    StatIcon1: TrendingUp,
    StatIcon2: TrendingUp,
    StatIcon3: TrendingUp,
    accentColor: "text-emerald-600 dark:text-emerald-400",
    accentBg: "bg-emerald-50 dark:bg-emerald-950/40",
    accentBorder: "border-emerald-200 dark:border-emerald-800/50",
    gradientFrom: "from-emerald-500/10",
  },
]

function StatCard({
  value,
  label,
  Icon,
  accentColor,
  accentBg,
}: {
  value: string
  label: string
  Icon: typeof TrendingUp
  accentColor: string
  accentBg: string
}) {
  return (
    <div className="flex items-center gap-3.5 rounded-xl border border-border bg-background p-3.5 shadow-xs">
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
          accentBg
        )}
      >
        <Icon size={15} className={accentColor} aria-hidden="true" />
      </div>
      <div>
        <p className="text-lg leading-none font-extrabold text-primary">
          {value}
        </p>
        <p className="mt-1 text-[11px] leading-tight font-semibold text-muted-foreground">
          {label}
        </p>
      </div>
    </div>
  )
}

function FeatureRow({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
        <CheckCircle2 size={12} className="text-primary" aria-hidden="true" />
      </span>
      <span className="text-sm leading-relaxed text-muted-foreground">
        {text}
      </span>
    </li>
  )
}

// ── Main Component ───────────────────────────────────────────────────────────

export function ServicesShowcase() {
  const t = useTranslations("SolutionsPage")
  const [activeTab, setActiveTab] = useState<TabId>("finance")
  const [, startTransition] = useTransition()

  const tab: TabConfig = TABS.find((tb) => tb.id === activeTab) ?? TABS[0]!

  const handleTabChange = useCallback((id: TabId) => {
    startTransition(() => setActiveTab(id))
  }, [])

  return (
    <section
      aria-label={t("serviceLabel")}
      className="relative overflow-hidden bg-muted/20 py-12 md:py-16"
    >
      {/* Ambient background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/6 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        {/* ── Section header ── */}
        <div className="mb-10 text-center">
          <span className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-primary uppercase">
            <Boxes size={12} aria-hidden="true" />
            {t("serviceLabel")}
          </span>
          <h2 className="mt-3.5 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {t("serviceTitle")}{" "}
            <span className="text-gradient-gold">
              {t("serviceTitleHighlight")}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {t("serviceDesc")}
          </p>
        </div>

        {/* ── Tab switcher ── */}
        <div
          role="tablist"
          aria-label={t("serviceLabel")}
          className="mb-6 flex flex-wrap justify-center gap-2"
        >
          {TABS.map((tb) => {
            const isActive = tb.id === activeTab
            return (
              <button
                key={tb.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`service-panel-${tb.id}`}
                id={`service-tab-${tb.id}`}
                onClick={() => handleTabChange(tb.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/25"
                    : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-foreground"
                )}
              >
                <tb.Icon size={15} aria-hidden="true" />
                {t(tb.labelKey)}
              </button>
            )
          })}
        </div>

        {/* ── Content panel (full-width) ── */}
        <div
          id={`service-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`service-tab-${tab.id}`}
          className={cn(
            "overflow-hidden rounded-3xl border border-border bg-background shadow-lg",
            "bg-linear-to-br",
            tab.gradientFrom,
            "to-background"
          )}
        >
          <div className="grid grid-cols-1 gap-0 lg:grid-cols-5">
            {/* LEFT — Title + description + features */}
            <div className="flex flex-col gap-5 p-6 lg:col-span-3 lg:p-8">
              {/* Icon + heading */}
              <div className="flex items-start gap-3.5">
                <div
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
                    tab.accentBg,
                    tab.accentBorder
                  )}
                >
                  <tab.Icon
                    size={20}
                    className={tab.accentColor}
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground md:text-xl">
                    {t(tab.titleKey)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground md:text-sm">
                    {t(tab.descKey)}
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-border" aria-hidden="true" />

              {/* Feature list — 2-col on md+ */}
              <ul
                className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                aria-label="Key capabilities"
              >
                <FeatureRow text={t(tab.feature1Key)} />
                <FeatureRow text={t(tab.feature2Key)} />
                <FeatureRow text={t(tab.feature3Key)} />
              </ul>

              {/* CTA */}
              <div className="mt-auto pt-2">
                <Link
                  href={"/#dang-ky" as unknown as Href}
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:-translate-y-0.5 hover:brightness-110"
                >
                  {t("serviceCta")}
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* RIGHT — KPI stats grid */}
            <div
              className={cn(
                "flex flex-col justify-center gap-3 border-border p-6 lg:col-span-2 lg:border-l lg:p-8",
                "bg-muted/30"
              )}
            >
              <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">
                Key Metrics
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
                <StatCard
                  value={t(tab.stat1ValueKey)}
                  label={t(tab.stat1LabelKey)}
                  Icon={tab.StatIcon1}
                  accentColor={tab.accentColor}
                  accentBg={tab.accentBg}
                />
                <StatCard
                  value={t(tab.stat2ValueKey)}
                  label={t(tab.stat2LabelKey)}
                  Icon={tab.StatIcon2}
                  accentColor={tab.accentColor}
                  accentBg={tab.accentBg}
                />
                <StatCard
                  value={t(tab.stat3ValueKey)}
                  label={t(tab.stat3LabelKey)}
                  Icon={tab.StatIcon3}
                  accentColor={tab.accentColor}
                  accentBg={tab.accentBg}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
