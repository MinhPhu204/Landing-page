import Carousel from "@/components/carousel"
import Hero from "@/components/hero"
import Stats from "@/components/stats"
import Team from "@/components/team"
import Contact from "@/components/contact"
import MissionVision from "@/components/mission-vision"
import LogoCloud from "@/components/logo-cloud"
import WhyChooseUs from "@/components/why-choose-us"
import Testimonials from "@/components/testimonials"
import FAQ from "@/components/faq"
import LatestNews from "@/components/latest-news"
import CTASection from "@/components/cta-section"
import { Reveal } from "@/components/reveal"
import { Locale } from "next-intl"
import { use } from "react"
import { setRequestLocale } from "next-intl/server"

export default function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params)

  setRequestLocale(locale as Locale)

  return (
    <>
      <Hero />

      <Reveal direction="up" delay={0}>
        <LogoCloud />
      </Reveal>

      <Reveal direction="up" delay={0}>
        <Stats />
      </Reveal>

      <Reveal direction="up" delay={0}>
        <Carousel />
      </Reveal>

      <Reveal direction="up" delay={0}>
        <WhyChooseUs />
      </Reveal>

      <Reveal direction="up" delay={0}>
        <Testimonials />
      </Reveal>

      <Reveal direction="up" delay={0}>
        <MissionVision />
      </Reveal>

      <Reveal direction="up" delay={0}>
        <Team />
      </Reveal>

      <Reveal direction="up" delay={0}>
        <LatestNews locale={locale} />
      </Reveal>

      <Reveal direction="up" delay={0}>
        <FAQ />
      </Reveal>

      <Reveal direction="up" delay={0}>
        <CTASection />
      </Reveal>

      <Reveal direction="up" delay={0}>
        <Contact />
      </Reveal>
    </>
  )
}
