"use client"

import { useTranslations } from "next-intl"
import { Quote } from "lucide-react"

export default function Testimonials() {
  const t = useTranslations("Testimonials")

  const testimonials = [
    {
      quote: t("quote1"),
      author: t("author1"),
      role: t("role1"),
    },
    {
      quote: t("quote2"),
      author: t("author2"),
      role: t("role2"),
    },
    {
      quote: t("quote3"),
      author: t("author3"),
      role: t("role3"),
    },
  ]

  return (
    <section className="border-y border-primary/10 bg-background py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold tracking-widest text-primary uppercase">
            {t("subtitle")}
          </p>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            {t("title")}{" "}
            <span className="text-gradient-gold">{t("titleHighlight")}</span>
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-between rounded-2xl border border-primary/25 bg-muted/20 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-background hover:shadow-lg"
            >
              <div>
                <Quote className="mb-6 h-8 w-8 text-primary/40" />
                <p className="mb-8 text-lg leading-relaxed font-medium text-foreground/80 italic">
                  &quot;{item.quote}&quot;
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 font-bold text-primary">
                  {item.author.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{item.author}</h4>
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
