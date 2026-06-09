import { Locale } from "next-intl"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import Image from "next/image"
import { Reveal } from "@/components/reveal"
import { AboutStats } from "@/components/about-stats"
import {
  Rocket,
  Lightbulb,
  Target,
  Users,
  CheckCircle2,
  ArrowRight,
  History,
  User,
} from "lucide-react"

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({
    locale: locale as Locale,
    namespace: "About",
  })
  return { title: t("title"), description: t("description") }
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const t = await getTranslations({
    locale: locale as Locale,
    namespace: "About",
  })

  const stats = [
    { target: 200, suffix: "+", label: t("stat1Label") },
    { target: 98, suffix: "%", label: t("stat2Label") },
    { target: 50, suffix: "+", label: t("stat3Label") },
    { target: 8, suffix: "+", label: t("stat4Label") },
  ]

  const coreValues = [
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: t("value1Title"),
      desc: t("value1Desc"),
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: t("value2Title"),
      desc: t("value2Desc"),
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: t("value3Title"),
      desc: t("value3Desc"),
    },
  ]

  return (
    <main className="overflow-x-hidden">
      {/*Hero Section*/}
      <section className="relative overflow-hidden bg-linear-to-br from-background via-background to-primary/5 pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-primary/8 blur-[130px]" />
          <div className="absolute top-20 -right-20 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[100px]" />
        </div>

        <div className="mx-auto max-w-5xl px-6 text-center">
          <Reveal direction="up" delay={0}>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-primary uppercase">
              <Rocket size={12} /> {t("heroLabel")}
            </span>

            <h1 className="mt-4 text-4xl leading-tight font-extrabold tracking-tight text-foreground md:text-4xl lg:text-5xl">
              {t("heroTitle")}{" "}
              <span className="text-gradient-gold">
                {t("heroTitleHighlight")}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {t("heroLead")}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/solutions"
                className="group inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-bold tracking-wider text-primary-foreground uppercase shadow-[0_0_20px_hsl(var(--primary)/0.4)] transition-all hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--primary)/0.6)]"
              >
                {t("heroCta")}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/*Stats Section*/}
      <AboutStats stats={stats} />

      {/*Origin Section*/}
      <section className="relative overflow-hidden bg-background px-6 py-12 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-16 md:flex-row">
            <Reveal direction="left" className="md:w-1/2">
              <div className="-rotate-3 rounded-[2rem] bg-card p-2 shadow-xl">
                <div className="flex h-[400px] items-center justify-center rounded-[1.8rem] bg-primary p-12 text-primary-foreground">
                  <div className="space-y-6 text-center">
                    <History className="mx-auto h-16 w-16 opacity-50" />
                    <h3 className="text-3xl font-bold italic">
                      {t("originQuote")}
                    </h3>
                    <p className="leading-relaxed opacity-80">
                      {t("originQuoteSub")}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal
              direction="right"
              delay={150}
              className="space-y-6 md:w-1/2"
            >
              <div className="h-1 w-12 bg-primary" />
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                {t("originTitle")}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t("originBody1")}
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t("originBody2")}
              </p>

              <div className="space-y-4 pt-4">
                {[t("originCheck1"), t("originCheck2")].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1 rounded-full bg-green-100 p-1 dark:bg-green-900/30">
                      <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                    </div>
                    <p className="font-medium text-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/*Parent Company Section*/}
      <section className="relative overflow-hidden border-y border-primary/10 bg-card/30 px-6 py-12 md:py-16">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
        </div>

        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-16 md:flex-row-reverse">
            <Reveal direction="right" className="md:w-1/2">
              <div className="rotate-3 rounded-[2rem] border border-primary/10 bg-background p-2 shadow-xl">
                <div className="flex h-[400px] flex-col justify-between rounded-[1.8rem] border border-primary/20 bg-linear-to-br from-primary/10 to-primary/5 p-10">
                  <div className="space-y-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-3.5 py-1 text-xs font-semibold text-primary uppercase">
                      Parent Company
                    </span>
                    <h3 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
                      Kim Long Calibration & Technologies
                    </h3>
                    <p className="text-lg leading-relaxed text-muted-foreground italic">
                      {t("parentSectionQuote")}
                    </p>
                  </div>

                  <div>
                    <a
                      href="https://kimlongcom.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-bold tracking-wider text-primary-foreground uppercase shadow-[0_0_15px_hsl(var(--primary)/0.3)] transition-all hover:scale-105 hover:shadow-[0_0_25px_hsl(var(--primary)/0.5)]"
                    >
                      {t("parentSectionCta")}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={150} className="space-y-6 md:w-1/2">
              <div className="h-1 w-12 bg-primary" />
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {t("parentSectionTitle")}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t("parentSectionDesc1")}
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t("parentSectionDesc2")}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/*Values Section*/}
      <section className="bg-muted/30 px-6 py-12 md:py-16">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground italic">
              {t("valuesTitle")}
            </h2>
            <div className="mx-auto h-1 w-20 rounded-full bg-primary" />
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3">
            {coreValues.map((value, i) => (
              <Reveal key={i} direction="up" delay={i * 100} className="h-full">
                <div className="group flex h-full flex-col rounded-3xl border border-primary/25 bg-card p-10 transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-2xl">
                  <div className="mb-8 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-background text-primary shadow-sm transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    {value.icon}
                  </div>
                  <h3 className="mb-4 text-xl font-bold text-foreground">
                    {value.title}
                  </h3>
                  <p className="flex-1 leading-relaxed text-muted-foreground">
                    {value.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/*Team Section*/}
      <section className="bg-background px-6 py-12 md:py-16">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 flex flex-col items-end justify-between gap-6 md:flex-row">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                {t("teamTitle")}
              </h2>
              <p className="text-base text-muted-foreground">{t("teamDesc")}</p>
            </div>
            <a
              href={`/${locale}#team`}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-bold tracking-wider text-primary-foreground uppercase shadow-md transition-all hover:bg-primary/90 hover:shadow-lg"
            >
              {t("teamCta")}
              <ArrowRight className="h-5 w-5" />
            </a>
          </Reveal>

          <Reveal direction="up" delay={100}>
            <div className="relative overflow-hidden rounded-[2.5rem] border border-primary/10 bg-card text-card-foreground shadow-2xl">
              <div className="grid md:grid-cols-2">
                {/* Left side content */}
                <div className="flex flex-col justify-center space-y-12 p-10 sm:p-14 md:p-16">
                  <div className="space-y-6">
                    <h3 className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">
                      {t("teamCultureTitle")}
                    </h3>
                    <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                      {t("teamCultureDesc")}
                    </p>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="flex -space-x-4">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-card bg-muted text-muted-foreground"
                        >
                          <User className="h-6 w-6" />
                        </div>
                      ))}
                    </div>
                    <div>
                      <div className="text-3xl font-extrabold text-foreground">
                        {t("teamStatValue")}
                      </div>
                      <div className="text-xs font-bold tracking-wider text-primary uppercase">
                        {t("teamStatLabel")}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right side image/badge */}
                <div className="relative min-h-[400px] overflow-hidden md:min-h-full">
                  <div className="absolute inset-0">
                    <Image
                      src="/team.jpg"
                      alt="Team working"
                      fill
                      className="object-cover opacity-100 transition-transform duration-700 hover:scale-105 dark:opacity-90"
                    />
                  </div>
                  <div className="absolute inset-0 bg-linear-to-r from-card via-card/15 to-transparent" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/*CTA Section */}
      <section className="relative overflow-hidden bg-background py-12 md:py-16">
        {/* Absolute background decorations */}
        <div className="pointer-events-none absolute top-0 left-1/2 h-full w-full -translate-x-1/2">
          <div className="absolute top-0 left-1/4 h-[500px] w-[500px] animate-pulse rounded-full bg-primary/10 blur-[120px] dark:bg-primary/5"></div>
          <div className="absolute right-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-amber-500/10 blur-[100px] dark:bg-amber-500/5"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <Reveal className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-primary/20 bg-primary/5 p-8 text-center shadow-2xl backdrop-blur-sm md:p-12 lg:p-20 dark:border-white/10 dark:bg-zinc-900/50">
              {/* Internal Mesh Glow */}
              <div className="bg-mesh pointer-events-none absolute inset-0 opacity-40 dark:opacity-20"></div>
              <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-overlay"></div>

              {/* Subtle Corner Glows */}
              <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-primary/20 blur-[80px]"></div>
              <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-amber-600/10 blur-[80px]"></div>

              <div className="relative z-20 flex flex-col items-center">
                <h2 className="mb-8 text-3xl leading-[1.2] font-bold tracking-tight text-foreground md:text-4xl lg:max-w-3xl">
                  <span className="text-gradient-gold block py-2">
                    {t("ctaTitle")}
                  </span>
                </h2>

                <p className="mb-12 max-w-2xl text-base leading-relaxed font-medium text-muted-foreground md:text-base dark:text-zinc-400">
                  {t("ctaDesc")}
                </p>

                <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
                  <a
                    href={`/${locale}#dang-ky`}
                    className="group shimmer-effect relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full bg-primary px-8 text-base font-bold text-primary-foreground shadow-[0_0_25px_rgba(184,134,11,0.25)] transition-all hover:scale-105 hover:bg-primary/90 active:scale-95"
                  >
                    <span className="relative z-10 flex items-center">
                      {t("ctaPrimary")}
                      <ArrowRight
                        size={18}
                        className="ml-3 transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </a>
                </div>
              </div>

              {/* Soft border light effect */}
              <div className="absolute top-0 right-0 left-0 z-30 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent dark:via-white/20"></div>

              {/* Abstract floating shapes */}
              <div className="pointer-events-none absolute top-1/2 left-10 hidden h-32 w-32 -translate-y-1/2 rotate-45 rounded-full border border-primary/10 lg:block dark:border-white/5"></div>
              <div className="pointer-events-none absolute top-1/4 right-20 hidden h-16 w-16 -rotate-12 rounded-lg border border-primary/20 lg:block dark:border-white/10"></div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
