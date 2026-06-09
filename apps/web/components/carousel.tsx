"use client"

import {
  Coins,
  Users,
  Package,
  Headset,
  Factory,
  FolderKanban,
  ShoppingCart,
} from "lucide-react"

import { FeatureCard } from "./feature-card"
import { useTranslations } from "next-intl"

import { Link } from "@/i18n/navigation"
import type { ComponentProps } from "react"
import { cn } from "@workspace/ui/lib/utils"

type Href = ComponentProps<typeof Link>["href"]

export default function CarouselDemo() {
  const tCarousel = useTranslations("Carousel")
  const tFinance = useTranslations("FinanceSolution")
  const tCRM = useTranslations("CRMSolution")
  const tHR = useTranslations("HRSolution")
  const tSC = useTranslations("SupplyChainSolution")
  const tMfg = useTranslations("ManufacturingSolution")
  const tProj = useTranslations("ProjectSolution")
  const tProc = useTranslations("ProcurementSolution")

  const features = [
    {
      title: tFinance("title"),
      description: tFinance("description"),
      IconBg: Coins,
      IconMain: Coins,
      href: "/solutions/finance",
    },
    {
      title: tHR("title"),
      description: tHR("description"),
      IconBg: Users,
      IconMain: Users,
      href: "/solutions/hr",
    },
    {
      title: tSC("title"),
      description: tSC("description"),
      IconBg: Package,
      IconMain: Package,
      href: "/solutions/supply-chain",
    },
    {
      title: tCRM("title"),
      description: tCRM("description"),
      IconBg: Headset,
      IconMain: Headset,
      href: "/solutions/crm",
    },
    {
      title: tMfg("title"),
      description: tMfg("description"),
      IconBg: Factory,
      IconMain: Factory,
      href: "/solutions/manufacturing",
    },
    {
      title: tProj("title"),
      description: tProj("description"),
      IconBg: FolderKanban,
      IconMain: FolderKanban,
      href: "/solutions/project-management",
    },
    {
      title: tProc("title"),
      description: tProc("description"),
      IconBg: ShoppingCart,
      IconMain: ShoppingCart,
      href: "/solutions/procurement",
    },
  ].map((feature) => ({ ...feature, ctaText: tCarousel("viewDetails") }))

  return (
    <section
      id="solutions"
      className="relative scroll-mt-24 overflow-hidden pt-6 pb-10 md:pt-8 md:pb-14"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold tracking-widest text-primary uppercase">
            {tCarousel("subtitle")}
          </p>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            {tCarousel("title")}{" "}
            <span className="text-gradient-gold">
              {tCarousel("titleHighlight")}
            </span>
          </h2>
          <div className="mt-6 h-1 w-24 bg-primary/50"></div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={cn(
                "col-span-1",
                "sm:col-span-1",
                "md:col-span-1",
                "lg:col-span-2",
                index === 6 ? "md:col-start-2 lg:col-start-auto" : "",
                index === 4 ? "lg:col-start-2" : ""
              )}
            >
              <FeatureCard
                {...feature}
                href={feature.href as unknown as Href}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
