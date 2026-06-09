"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@workspace/ui/components/carousel"
import Autoplay from "embla-carousel-autoplay"
import { TeamCard } from "./team-card"
import { useTranslations } from "next-intl"

export default function Team() {
  const t = useTranslations("Team")

  const alt = (name: string, title: string) => t("portraitAlt", { name, title })

  const teamMembers = [
    {
      name: t("member1_name"),
      title: t("member1_title"),
      bio: t("member1_bio"),
      imageUrl: "/logo/logo-light-full.png",
      imageAlt: alt(t("member1_name"), t("member1_title")),
    },
    {
      name: t("member2_name"),
      title: t("member2_title"),
      bio: t("member2_bio"),
      imageUrl: "/logo/logo-light-full.png",
      imageAlt: alt(t("member2_name"), t("member2_title")),
    },
    {
      name: t("member3_name"),
      title: t("member3_title"),
      bio: t("member3_bio"),
      imageUrl: "/logo/logo-light-full.png",
      imageAlt: alt(t("member3_name"), t("member3_title")),
    },
    {
      name: t("member4_name"),
      title: t("member4_title"),
      bio: t("member4_bio"),
      imageUrl: "/logo/logo-light-full.png",
      imageAlt: alt(t("member4_name"), t("member4_title")),
    },
    {
      name: t("member5_name"),
      title: t("member5_title"),
      bio: t("member5_bio"),
      imageUrl: "/logo/logo-light-full.png",
      imageAlt: alt(t("member5_name"), t("member5_title")),
    },
    {
      name: t("member6_name"),
      title: t("member6_title"),
      bio: t("member6_bio"),
      imageUrl: "/logo/logo-light-full.png",
      imageAlt: alt(t("member6_name"), t("member6_title")),
    },
    {
      name: t("member7_name"),
      title: t("member7_title"),
      bio: t("member7_bio"),
      imageUrl: "/logo/logo-light-full.png",
      imageAlt: alt(t("member5_name"), t("member5_title")),
    },
    {
      name: t("member8_name"),
      title: t("member8_title"),
      bio: t("member8_bio"),
      imageUrl: "/logo/logo-light-full.png",
      imageAlt: alt(t("member8_name"), t("member8_title")),
    },
  ]

  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)

  const plugin = React.useMemo(
    () => Autoplay({ delay: 6000, stopOnInteraction: false }),
    []
  )

  React.useEffect(() => {
    if (!api) {
      return
    }

    setCurrent(api.selectedScrollSnap())

    const onSelect = () => setCurrent(api.selectedScrollSnap())
    api.on("select", onSelect)

    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  return (
    <section
      id="team"
      className="relative scroll-mt-24 overflow-hidden py-10 md:py-14"
    >
      <div className="mx-auto max-w-7xl px-6 text-center">
        <p className="mb-3 text-sm font-semibold tracking-widest text-primary uppercase">
          {t("subtitle")}
        </p>
        <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
          {t("title")}{" "}
          <span className="text-gradient-gold">{t("titleHighlight")}</span>
        </h2>
        <p className="mx-auto mb-16 max-w-2xl font-light text-muted-foreground">
          {t("description")}
        </p>

        <div className="relative">
          <Carousel
            setApi={setApi}
            opts={{
              align: "center",
              loop: true,
            }}
            plugins={[plugin]}
            className="w-full"
          >
            <CarouselContent className="-ml-6 py-8">
              {teamMembers.map((member, index) => (
                <CarouselItem
                  key={index}
                  className="basis-full pl-6 md:basis-1/2 lg:basis-1/3"
                >
                  <div
                    className={`relative h-full transition-all duration-700 ${
                      current === index
                        ? "z-10 opacity-100 md:-mt-8"
                        : "z-0 md:scale-95 md:opacity-50"
                    }`}
                  >
                    <TeamCard {...member} isActive={current === index} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  )
}
