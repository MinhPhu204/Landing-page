"use client"

import { useEffect } from "react"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@workspace/ui/components/navigation-menu"
import { useTranslations } from "next-intl"
import { Link, usePathname } from "@/i18n/navigation"
import type { ComponentProps, MouseEvent } from "react"

type Href = ComponentProps<typeof Link>["href"]

type NavMenuProps = ComponentProps<typeof NavigationMenu> & {
  onLinkClick?: () => void
}

const linkClass = `${navigationMenuTriggerStyle()} bg-transparent uppercase hover:bg-transparent hover:text-primary data-[state=open]:bg-transparent data-active:bg-transparent cursor-pointer`

interface NavItem {
  key: string
  href: string
  isHash?: boolean
}

export const NavMenu = ({ onLinkClick, ...props }: NavMenuProps) => {
  const t = useTranslations("NavMenu")
  const pathname = usePathname()
  const isHomePage = pathname === "/"

  useEffect(() => {
    if (typeof window === "undefined") return

    const hash = window.location.hash
    if (!hash) return

    const sectionId = hash.replace("#", "")
    let attempts = 0

    const tryScroll = () => {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      } else if (attempts < 10) {
        attempts++
        setTimeout(tryScroll, 100)
      }
    }

    const timer = setTimeout(tryScroll, 150)
    return () => clearTimeout(timer)
  }, [pathname])

  const navItems: NavItem[] = [
    { key: "home", href: "/" },
    { key: "about", href: "/about" },
    { key: "solutions", href: "/solutions" },
    { key: "vision", href: "/#vision", isHash: true },
    { key: "team", href: "/#team", isHash: true },
    { key: "news", href: "/news" },
  ]

  function handleClick(event: MouseEvent<HTMLAnchorElement>, item: NavItem) {
    onLinkClick?.()

    // If it's a hash link and we're already on the home page, do smooth scroll
    if (item.isHash && isHomePage) {
      const sectionId = item.href.split("#")[1]
      if (!sectionId) return

      const section = document.getElementById(sectionId)
      if (section) {
        event.preventDefault()
        section.scrollIntoView({ behavior: "smooth" })
        // Update URL hash without jumping
        window.history.pushState(null, "", item.href)
      }
    }
  }

  return (
    <NavigationMenu {...props}>
      <NavigationMenuList className="data-[orientation=vertical]:-ms-2 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start data-[orientation=vertical]:justify-start">
        {navItems.map((item) => (
          <NavigationMenuItem key={item.key}>
            <NavigationMenuLink asChild className={linkClass}>
              <Link
                href={item.href as unknown as Href}
                onClick={(e) => handleClick(e, item)}
                // Standard Next.js Link handles localized hrefs automatically via next-intl
              >
                {t(item.key)}
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}
