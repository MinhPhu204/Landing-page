"use client"
import { SunIcon, MoonIcon } from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import { useTranslations, useLocale } from "next-intl"
import { Link } from "@/i18n/navigation"
import { LanguageSwitcher } from "./language-switcher"
import { Logo } from "@/components/logo"
import { NavMenu } from "@/components/nav-menu"
import { NavigationSheet } from "@/components/navigation-sheet"
import { useTheme } from "next-themes"

const Navbar = () => {
  const { resolvedTheme, setTheme } = useTheme()
  const t = useTranslations("Navbar")
  const locale = useLocale()

  const handleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }
  return (
    <nav className="sticky top-0 z-50 h-16 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="mx-auto flex h-full w-full items-center justify-between px-6 lg:px-12">
        <div className="flex items-center gap-4 lg:gap-12">
          <Link
            href="/"
            className="inline-flex shrink-0"
            aria-label="KimLong Soft home"
          >
            <Logo />
          </Link>

          <NavMenu className="hidden xl:block" />
        </div>

        <div className="flex items-center gap-3">
          <Button
            asChild
            className="hidden font-bold uppercase shadow-[0_0_15px_hsl(var(--primary)/0.4)] transition-all hover:scale-105 hover:shadow-[0_0_25px_hsl(var(--primary)/0.6)] xl:inline-flex"
          >
            <a href={`/${locale}/#dang-ky`}>{t("demo")}</a>
          </Button>
          <LanguageSwitcher />
          <Button
            size="icon"
            variant="outline"
            onClick={handleTheme}
            aria-label="Toggle theme"
          >
            <SunIcon className="h-6 w-6 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <MoonIcon className="absolute h-6 w-6 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          </Button>

          <div className="xl:hidden">
            <NavigationSheet />
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
