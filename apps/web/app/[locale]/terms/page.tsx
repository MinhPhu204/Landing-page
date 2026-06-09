import { Locale } from "next-intl"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { ArrowLeft } from "lucide-react"

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({
    locale: locale as Locale,
    namespace: "Terms",
  })

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  const t = await getTranslations({
    locale: locale as Locale,
    namespace: "Terms",
  })

  return (
    <div className="mx-auto max-w-4xl px-6 py-32">
      <Link
        href="/"
        className="group mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-4 py-2 text-sm font-medium text-muted-foreground backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_15px_hsl(var(--primary)/0.2)]"
      >
        <ArrowLeft
          size={16}
          className="transition-transform group-hover:-translate-x-1"
        />
        {t("backHome")}
      </Link>

      <div className="glass-card overflow-hidden rounded-2xl p-8 md:p-12">
        <div className="mb-12 border-b border-border/50 pb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{t("lead")}</p>
        </div>

        <div className="space-y-12">
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-foreground">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm text-primary">
                01
              </span>
              {t("section1Title")}
            </h2>
            <p className="pl-0 leading-relaxed text-muted-foreground md:pl-10">
              {t("section1Body")}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-foreground">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm text-primary">
                02
              </span>
              {t("section2Title")}
            </h2>
            <p className="pl-0 leading-relaxed text-muted-foreground md:pl-10">
              {t("section2Body")}
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
