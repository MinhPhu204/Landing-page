"use client"

import { useEffect, useRef, useState } from "react"
import { useCountUp } from "@/hooks/use-count-up"

interface StatItem {
  target: number
  suffix: string
  label: string
}

function StatItemComponent({
  stat,
  triggered,
  delayIndex,
}: {
  stat: StatItem
  triggered: boolean
  delayIndex: number
}) {
  const count = useCountUp(stat.target, 1500 + delayIndex * 100, triggered)
  return (
    <div className="text-center">
      <div className="mb-2 text-4xl font-extrabold tracking-tight text-primary">
        <span className="text-gradient-gold">
          {triggered ? count : 0}
          {stat.suffix}
        </span>
      </div>
      <div className="text-sm font-semibold text-muted-foreground">
        {stat.label}
      </div>
    </div>
  )
}

export function AboutStats({ stats }: { stats: StatItem[] }) {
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
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className="border-y border-primary/30 bg-card py-12 shadow-xs transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <StatItemComponent
              key={i}
              stat={stat}
              triggered={triggered}
              delayIndex={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
