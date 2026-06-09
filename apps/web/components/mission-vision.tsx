"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@workspace/ui/components/carousel"
import Autoplay from "embla-carousel-autoplay"
import { useTranslations } from "next-intl"
import LoadingImage from "./loading-image"

const slides = [
  {
    src: "/mission1.jpeg",
    altKey: "imageAlt1" as const,
  },
  {
    src: "/mission2.jpeg",
    altKey: "imageAlt2" as const,
  },
  {
    src: "/mission4.jpg",
    altKey: "imageAlt3" as const,
  },
]

export default function MissionVision() {
  const t = useTranslations("MissionVision")
  const plugin = React.useMemo(
    () => Autoplay({ delay: 3000, stopOnInteraction: false }),
    []
  )

  return (
    <section
      id="vision"
      className="relative scroll-mt-24 overflow-hidden border-y border-primary/10 bg-muted/50 py-10 md:py-14 dark:bg-background/30"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 md:grid-cols-2 lg:gap-24">
          <div className="relative order-2 h-[400px] md:order-1">
            <div className="absolute -inset-4 rounded-full bg-primary/20 blur-2xl"></div>

            <div className="glass-card relative h-full overflow-hidden rounded-2xl border border-primary/30 p-2">
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                orientation="vertical"
                plugins={[plugin]}
                className="h-full w-full"
              >
                <CarouselContent className="mt-0 h-[382px]">
                  {slides.map((slide) => (
                    <CarouselItem
                      key={slide.altKey}
                      className="basis-full pt-0"
                    >
                      <div className="relative h-full min-h-[382px] w-full">
                        <LoadingImage
                          src={slide.src}
                          alt={t(slide.altKey)}
                          fill
                          className="rounded-xl object-cover opacity-80 mix-blend-luminosity transition-all duration-700 hover:opacity-100 hover:mix-blend-normal"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="pointer-events-none absolute inset-0 rounded-xl bg-primary/20 mix-blend-overlay"></div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative mb-12 border-l-2 border-primary pl-8">
              <div className="absolute top-2 left-[-9px] h-4 w-4 rounded-full border-2 border-primary bg-background"></div>
              <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
                {t("title1")}{" "}
                <span className="text-primary">{t("title1Highlight")}</span>
              </h2>
              <p className="text-base leading-relaxed font-light text-muted-foreground">
                {t("desc1")}
              </p>
            </div>

            <div className="relative border-l-2 border-primary pl-8">
              <div className="absolute top-2 left-[-9px] h-4 w-4 rounded-full border-2 border-primary bg-background"></div>
              <h3 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
                {t("title2")}{" "}
                <span className="text-primary">{t("title2Highlight")}</span>
              </h3>
              <p className="text-base leading-relaxed font-light text-muted-foreground">
                {t("desc2")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
