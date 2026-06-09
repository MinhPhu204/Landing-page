"use client"
import { Mail, MapPin, Phone } from "lucide-react"
import { useTranslations } from "next-intl"
import React from "react"
import { Link } from "@/i18n/navigation"
import { Logo } from "@/components/logo"
import IconZalo from "./icons/icon-zalo"
import IconFacebook from "./icons/icon-facbook"
type FooterLink = {
  title: string
  href: string
  icon?: React.ReactNode
  map?: React.ReactNode
}

type FooterSection = {
  title: string
  links: FooterLink[]
}

const socialLinks = [
  {
    href: "https://www.facebook.com/klerp",
    label: "Facebook",
    icon: <IconFacebook className="min-h-6 min-w-6 text-primary" />,
  },
  {
    href: "https://zalo.me/0909899267",
    label: "Zalo",
    icon: <IconZalo className="min-h-6 min-w-6 text-primary" />,
  },
]

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=C%C3%B4ng+ty+Hi%E1%BB%87u+chu%E1%BA%A9n+Kim+Long+111+L%C6%B0%E1%BB%9Dng+%C4%90%E1%BB%8Bnh+C%E1%BB%A7a"

const Footer = () => {
  const t = useTranslations("Footer")

  const footerSections: FooterSection[] = [
    {
      title: t("module1"),
      links: [
        { title: t("link1_1"), href: "#solutions" },
        { title: t("link1_2"), href: "#solutions" },
        { title: t("link1_3"), href: "#solutions" },
        { title: t("link1_4"), href: "#solutions" },
      ],
    },
    {
      title: t("module2"),
      links: [
        {
          title:
            "111 Lương Định Của, Khu phố 3, An Khánh, Hồ Chí Minh, Việt Nam",
          icon: <MapPin className="min-h-6 min-w-6 text-primary" />,
          href: mapsUrl,
          map: (
            <iframe
              className="w-full rounded-sm"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.2955568123266!2d106.7371204!3d10.788660300000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175261a1d022f03%3A0xb174960be8081161!2zQ8O0bmcgVHkgSGnhu4d1IENodeG6qW4gS2ltIExvbmc!5e0!3m2!1svi!2s!4v1779942160939!5m2!1svi!2s"
              loading="lazy"
            />
          ),
        },
        {
          title: "+84 (028) 3520.6789",
          icon: <Phone className="min-h-6 min-w-6 text-primary" />,
          href: "tel:+842835206789",
        },
        {
          title: "info@kimlongsoft.com",
          icon: <Mail className="min-h-6 min-w-6 text-primary" />,
          href: "mailto:info@kimlongsoft.com",
        },
      ],
    },
  ]

  return (
    <div className="mt-10 flex flex-col">
      <footer className="border-t">
        <div className="mx-auto max-w-(--breakpoint-xl)">
          <div className="grid grid-cols-12 gap-x-8 gap-y-10 px-6 py-12 xl:px-0">
            <div className="col-span-full lg:col-span-6">
              <Link href="/" className="inline-flex" aria-label="KL home">
                <Logo />
              </Link>

              <p className="mt-4 text-muted-foreground">{t("description")}</p>

              <div className="mt-4 border-l-2 border-primary/30 pl-3 text-sm text-muted-foreground/80">
                {t("parentCompanyText")}{" "}
                <a
                  href="https://kimlongcom.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground transition-colors hover:text-primary hover:underline"
                >
                  {t("parentCompanyName")}
                </a>
              </div>

              <div className="mt-6 flex items-center gap-5">
                {socialLinks.map(({ href, label, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {footerSections.map(({ title, links }) => (
              <div
                key={title}
                className="col-span-full md:col-span-6 lg:col-span-3"
              >
                <p className="text-sm font-medium">{title}</p>
                <ul className="mt-6 space-y-4">
                  {links.map((link) => (
                    <li key={link.title}>
                      <a
                        className="flex flex-col gap-2 text-muted-foreground hover:text-foreground"
                        href={link.href}
                        {...(link.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        <div className="flex items-center gap-2">
                          {link.icon}
                          {link.title}
                        </div>
                        <div className="flex items-center gap-2">
                          {link.map}
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </footer>

      <div className="border-t">
        <div className="mx-auto flex max-w-(--breakpoint-xl) flex-col items-center justify-between gap-6 px-6 py-8 sm:flex-row sm:gap-12 xl:px-0">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-10">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} KimLong Soft.{" "}
              {t("allRightsReserved")}
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link
                href="/terms"
                className="hover:text-primary hover:underline"
              >
                {t("terms")}
              </Link>
              <Link
                href="/terms"
                className="hover:text-primary hover:underline"
              >
                {t("privacy")}
              </Link>
              <Link
                href="/terms"
                className="hover:text-primary hover:underline"
              >
                {t("cookie")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
