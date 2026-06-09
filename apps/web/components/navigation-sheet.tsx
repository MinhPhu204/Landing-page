"use client"

import { useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@workspace/ui/components/sheet"
import { useTranslations } from "next-intl"
import { Logo } from "@/components/logo"
import { NavMenu } from "@/components/nav-menu"
import { Link } from "@/i18n/navigation"

export const NavigationSheet = () => {
  const [open, setOpen] = useState(false)
  const t = useTranslations("Navbar")

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          suppressHydrationWarning
          size="icon"
          variant="outline"
          aria-label={t("toggleMenu")}
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent className="px-6 py-3">
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
        <Link
          href="/"
          className="inline-flex"
          aria-label="KimLong Soft home"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </Link>
        <NavMenu
          className="mt-6 [&>div]:h-full"
          orientation="vertical"
          onLinkClick={() => setOpen(false)}
        />
      </SheetContent>
    </Sheet>
  )
}
