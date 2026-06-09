import { Inter } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import FloatingContact from "@/components/floating-contact"
import { PageTransition } from "@/components/page-transition"
import { HashScroll } from "@/components/hash-scroll"
import { PostTranslationProvider } from "@/components/post-translation-provider"
import { hasLocale, Locale, NextIntlClientProvider } from "next-intl"
import { notFound } from "next/navigation"
import { routing } from "@/i18n/routing"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { cn } from "@workspace/ui/lib/utils"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export async function generateMetadata(
  props: Omit<LayoutProps<"/[locale]">, "children">
) {
  const { locale } = await props.params

  const t = await getTranslations({
    locale: locale as Locale,
    namespace: "LocaleLayout",
  })

  const title = t("title")
  const description = t("description")

  return {
    title,
    description,
  }
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)

  return (
    <html
      suppressHydrationWarning
      lang={locale === "vi" ? "vi" : "en"}
      className={cn("font-sans antialiased", inter.variable)}
    >
      <body>
        <NextIntlClientProvider>
          <PostTranslationProvider>
            <ThemeProvider>
              <Navbar />
              <PageTransition>
                {children}
                <Footer />
              </PageTransition>
              <FloatingContact />
              <HashScroll />
            </ThemeProvider>
          </PostTranslationProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
