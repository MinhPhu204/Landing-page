"use client"

import { useTranslations } from "next-intl"
import { Button } from "@workspace/ui/components/button"
import { ArrowRight } from "lucide-react"

export default function CTASection() {
  const t = useTranslations("CTASection")

  return (
    <section className="relative overflow-hidden bg-background py-16 md:py-24">
      {/* Absolute background decorations */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-full w-full -translate-x-1/2">
        <div className="absolute top-0 left-1/4 h-[500px] w-[500px] animate-pulse rounded-full bg-primary/10 blur-[120px] dark:bg-primary/5"></div>
        <div className="absolute right-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-amber-500/10 blur-[100px] dark:bg-amber-500/5"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-primary/20 bg-primary/5 px-5 py-10 text-center shadow-2xl backdrop-blur-sm sm:p-8 md:p-12 lg:p-20 dark:border-white/10 dark:bg-zinc-900/50">
          {/* Internal Mesh Glow */}
          <div className="bg-mesh pointer-events-none absolute inset-0 opacity-40 dark:opacity-20"></div>
          <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-overlay"></div>

          {/* Subtle Corner Glows */}
          <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-primary/20 blur-[80px]"></div>
          <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-amber-600/10 blur-[80px]"></div>

          <div className="relative z-20 flex flex-col items-center">
            <h2 className="mb-8 text-3xl leading-[1.2] font-bold tracking-tight text-foreground md:text-4xl lg:max-w-3xl">
              <span className="text-gradient-gold block py-2">
                {t("title")}
              </span>
            </h2>

            <p className="mb-12 max-w-2xl text-base leading-relaxed font-medium text-muted-foreground md:text-base dark:text-zinc-400">
              {t("description")}
            </p>

            <Button
              className="group shimmer-effect relative h-auto min-h-12 w-full overflow-hidden rounded-full bg-primary px-5 py-3.5 text-xs font-bold text-primary-foreground shadow-[0_0_25px_rgba(184,134,11,0.25)] transition-all hover:scale-105 hover:bg-primary/90 active:scale-95 sm:w-auto sm:px-8 sm:text-sm md:h-14 md:text-base"
              onClick={() => {
                const contactSection = document.getElementById("dang-ky")
                contactSection?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              <span className="relative z-10 flex items-center justify-center text-center">
                {t("button")}
                <ArrowRight
                  size={18}
                  className="ml-2 shrink-0 transition-transform group-hover:translate-x-1 sm:ml-3"
                />
              </span>
            </Button>

            {/* Soft border light effect moved to top of card */}
          </div>

          {/* Soft border light effect */}
          <div className="absolute top-0 right-0 left-0 z-30 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent dark:via-white/20"></div>

          {/* Abstract floating shapes */}
          <div className="pointer-events-none absolute top-1/2 left-10 hidden h-32 w-32 -translate-y-1/2 rotate-45 rounded-full border border-primary/10 lg:block dark:border-white/5"></div>
          <div className="pointer-events-none absolute top-1/4 right-20 hidden h-16 w-16 -rotate-12 rounded-lg border border-primary/20 lg:block dark:border-white/10"></div>
        </div>
      </div>
    </section>
  )
}
