import createMiddleware from "next-intl/middleware"
import { routing } from "./i18n/routing"

export default createMiddleware(routing)

export const config = {
  // Match only internationalized pathnames
  matcher: [
    // Enable a redirect to a matching locale at the root
    "/",

    // Match all paths starting with /en or /vi
    "/(en|vi)/:path*",

    // Match pathnames without a locale prefix, excluding system paths, assets, and files
    "/((?!api|_next/static|_next/image|favicon.ico|manifest.webmanifest|logo|Partner|sitemap.xml|robots.txt|studio|.*\\..*).*)",
  ],
}
