"use client"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion"
import { useTranslations } from "next-intl"

export default function FAQ() {
  const t = useTranslations("FAQ")

  const faqs = [
    { q: t("q1"), a: t("a1"), value: "item-1" },
    { q: t("q2"), a: t("a2"), value: "item-2" },
    { q: t("q3"), a: t("a3"), value: "item-3" },
    { q: t("q4"), a: t("a4"), value: "item-4" },
  ]

  return (
    <section className="scroll-mt-24 bg-background py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold tracking-widest text-primary uppercase">
            {t("subtitle")}
          </p>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            {t("title")}{" "}
            <span className="text-primary">{t("titleHighlight")}</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq) => (
            <AccordionItem key={faq.value} value={faq.value}>
              <AccordionTrigger className="text-base font-semibold hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
