"use client"

import { ArrowRight } from "lucide-react"
import { useTranslations } from "next-intl"
import LoadingImage from "./loading-image"

export default function Hero() {
  const t = useTranslations("Hero")
  return (
    <div className="relative overflow-hidden border-b border-primary/10 pt-4 pb-12 md:pt-6 md:pb-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-2">
        <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:py-4 lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary"></span>
            <span className="text-xs font-medium tracking-widest text-primary uppercase">
              {t("brand")}
            </span>
          </div>
          <h1 className="mb-6 text-4xl leading-tight font-bold lg:text-4xl xl:text-5xl">
            {t("title1")} <br />
            <span className="text-gradient-gold">{t("title2")}</span>
          </h1>
          <p className="mb-8 max-w-xl text-base leading-relaxed font-light text-muted-foreground lg:text-base">
            {t("description")}
          </p>
          <div className="flex flex-col items-center gap-5 sm:flex-row lg:justify-start">
            <a
              href="#dang-ky"
              className="flex items-center justify-center rounded-sm bg-primary px-6 py-3 text-center text-sm font-bold tracking-wider text-primary-foreground uppercase shadow-[0_0_20px_hsl(var(--primary)/0.4)] transition-all hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--primary)/0.6)]"
            >
              {t("start")} <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="#vision"
              className="rounded-sm border border-primary/50 px-6 py-3 text-center text-sm font-bold tracking-wider text-primary uppercase transition-colors hover:bg-primary/10"
            >
              {t("explore")}
            </a>
          </div>
        </div>

        <div className="relative z-10 mt-8 flex w-full items-center justify-center lg:mt-0 lg:py-4">
          <div className="absolute inset-0 rounded-full bg-primary/15 blur-[100px]"></div>
          <div className="relative aspect-video w-full max-w-2xl overflow-hidden rounded-2xl border border-primary/25 shadow-2xl">
            <LoadingImage
              src="/hero.jpg"
              alt={t("heroImageAlt")}
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              priority
              sizes="(max-width: 1024px) 100vw, 640px"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
