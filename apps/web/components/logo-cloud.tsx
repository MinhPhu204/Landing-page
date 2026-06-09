"use client"

import { useTranslations } from "next-intl"
import Image from "next/image"

export default function LogoCloud() {
  const t = useTranslations("LogoCloud")

  const logos = [
    { src: "/Partner/bv-fv.png", alt: "Partner 1" },
    { src: "/Partner/cocacola.png", alt: "Partner 2" },
    { src: "/Partner/jabill.png", alt: "Partner 3" },
    { src: "/Partner/kumho.png", alt: "Partner 4" },
    { src: "/Partner/nestle.jpg", alt: "Partner 5" },
    { src: "/Partner/samsung.png", alt: "Partner 6" },
    { src: "/Partner/olam.png", alt: "Partner 7" },
    { src: "/Partner/tien-phong-plastic.png", alt: "Partner 8" },
    { src: "/Partner/panasonic.png", alt: "Partner 9" },
    { src: "/Partner/rohto.png", alt: "Partner 10" },
  ]

  return (
    <section className="border-b border-primary/10 bg-background py-10 md:py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-center justify-center gap-4">
          <div className="h-px w-12 bg-primary/40"></div>

          <p className="text-center text-base font-semibold tracking-widest text-primary/70 uppercase">
            {t("title")}
          </p>

          <div className="h-px w-12 bg-primary/40"></div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex h-12 w-28 items-center justify-center rounded-lg border border-transparent bg-transparent p-2.5 shadow-none transition duration-300 hover:scale-105 sm:h-14 sm:w-32 md:h-16 md:w-36 dark:border-white/10 dark:bg-[#fafaf7] dark:shadow-sm"
            >
              <div className="relative h-full w-full">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="object-contain dark:mix-blend-multiply"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
