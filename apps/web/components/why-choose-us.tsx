"use client"

import { useTranslations } from "next-intl"
import { CheckCircle2, ShieldCheck, HeadphonesIcon } from "lucide-react"

export default function WhyChooseUs() {
  const t = useTranslations("WhyChooseUs")

  const features = [
    {
      title: t("reason1"),
      desc: t("desc1"),
      icon: CheckCircle2,
    },
    {
      title: t("reason2"),
      desc: t("desc2"),
      icon: ShieldCheck,
    },
    {
      title: t("reason3"),
      desc: t("desc3"),
      icon: HeadphonesIcon,
    },
  ]

  return (
    <section className="scroll-mt-24 bg-muted/30 py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold tracking-widest text-primary uppercase">
            {t("subtitle")}
          </p>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            {t("title")}{" "}
            <span className="text-primary">{t("titleHighlight")}</span>
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="group relative flex h-full flex-col rounded-2xl border border-primary/25 bg-background p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
              >
                <div className="mb-6 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon size={24} />
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="flex-1 leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
