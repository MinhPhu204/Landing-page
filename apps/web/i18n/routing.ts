import { defineRouting } from "next-intl/routing"

export const routing = defineRouting({
  locales: ["en", "vi"],
  defaultLocale: "en",
  pathnames: {
    "/": "/",
    "/terms": "/terms",
    "/solutions": "/solutions",
    "/about": "/about",
    "/news": "/news",
    "/news/[slug]": "/news/[slug]",
    "/solutions/finance": "/solutions/finance",
    "/solutions/hr": "/solutions/hr",
    "/solutions/supply-chain": "/solutions/supply-chain",
    "/solutions/crm": "/solutions/crm",
    "/solutions/manufacturing": "/solutions/manufacturing",
    "/solutions/project-management": "/solutions/project-management",
    "/solutions/procurement": "/solutions/procurement",
  },
})
