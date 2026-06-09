"use client"

import { useEffect, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { useCountUp } from "@/hooks/use-count-up"

interface StatItemProps {
  target: number
  suffix: string
  label: string
  description: string
  triggered: boolean
  duration?: number
}

function StatItem({
  target,
  suffix,
  label,
  description,
  triggered,
  duration,
}: StatItemProps) {
  const count = useCountUp(target, duration, triggered)

  return (
    <div>
      <span className="text-gradient-gold text-5xl font-medium tracking-tight md:text-6xl">
        {count.toLocaleString("de-DE")}
        {suffix}
      </span>
      <p className="mt-6 text-lg font-medium">{label}</p>
      <p className="mt-2 text-muted-foreground">{description}</p>
    </div>
  )
}

const Stats = () => {
  const t = useTranslations("Stats")
  const ref = useRef<HTMLDivElement>(null)
  const [triggered, setTriggered] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setTriggered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="pt-8 pb-6 md:pt-12 md:pb-8">
      <div className="mx-auto w-full max-w-7xl px-6">
        <h2 className="text-3xl font-medium tracking-[-0.04em] md:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-4.5 max-w-2xl text-base text-muted-foreground md:text-base">
          {t("description")}
        </p>

        <div
          ref={ref}
          className="mt-16 grid gap-x-10 gap-y-16 sm:mt-24 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4"
        >
          <StatItem
            target={100}
            suffix="+"
            label={t("stat1")}
            description={t("desc1")}
            triggered={triggered}
            duration={1400}
          />
          <StatItem
            target={50000}
            suffix="+"
            label={t("stat2")}
            description={t("desc2")}
            triggered={triggered}
            duration={2000}
          />
          <StatItem
            target={500}
            suffix="+"
            label={t("stat3")}
            description={t("desc3")}
            triggered={triggered}
            duration={1600}
          />
          {/* 24/7 không phải số thông thường, hiển thị tĩnh kèm fade-in */}
          <div>
            <span
              className={`text-gradient-gold text-5xl font-medium tracking-tight transition-opacity duration-700 md:text-6xl ${triggered ? "opacity-100" : "opacity-0"}`}
            >
              24/7
            </span>
            <p className="mt-6 text-lg font-medium">{t("stat4")}</p>
            <p className="mt-2 text-muted-foreground">{t("desc4")}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Stats
