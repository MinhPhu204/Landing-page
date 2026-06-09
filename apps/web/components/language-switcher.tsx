"use client"

import { useLocale } from "next-intl"
import { usePathname, useRouter } from "@/i18n/navigation"
import { useParams } from "next/navigation"
import { Button } from "@workspace/ui/components/button"
import Image from "next/image"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"
import { usePostTranslation } from "@/components/post-translation-provider"

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const params = useParams()
  const { translationKey } = usePostTranslation()

  const switchLanguage = async (newLocale: string) => {
    if (translationKey && params?.slug) {
      try {
        const res = await fetch(
          `/api/post-translation?translationKey=${encodeURIComponent(translationKey)}&locale=${newLocale}`
        )
        if (res.ok) {
          const data = await res.json()
          if (data.slug) {
            router.replace(
              {
                pathname: "/news/[slug]",
                params: { slug: data.slug },
              } as Parameters<typeof router.replace>[0],
              { locale: newLocale }
            )
            return
          }
        }
      } catch {
        // fall through to default behaviour
      }

      router.replace({ pathname: "/news" }, { locale: newLocale })
      return
    }

    // Default: just swap the locale prefix, keep the same path
    // @ts-expect-error - next-intl strict types
    router.replace({ pathname, params }, { locale: newLocale })
  }

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          suppressHydrationWarning
          variant="outline"
          size="icon"
          className="overflow-hidden rounded-full"
        >
          <Image
            src={
              locale === "en" ? "/logo/united-states.png" : "/logo/vietnam.png"
            }
            alt={locale === "en" ? "English" : "Tiếng Việt"}
            width={24}
            height={24}
            className="h-6 w-6 rounded-full object-cover"
          />
          <span className="sr-only">Toggle language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[150px]">
        <DropdownMenuItem
          onClick={() => switchLanguage("vi")}
          className="flex cursor-pointer items-center gap-2"
        >
          <Image
            src="/logo/vietnam.png"
            alt="Tiếng Việt"
            width={24}
            height={24}
            className="h-6 w-6 rounded-full object-cover"
          />
          <span className="whitespace-nowrap">Tiếng Việt</span>
          {locale === "vi" && <span className="ml-auto">✓</span>}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => switchLanguage("en")}
          className="flex cursor-pointer items-center gap-2"
        >
          <Image
            src="/logo/united-states.png"
            alt="English"
            width={24}
            height={24}
            className="h-6 w-6 rounded-full object-cover"
          />
          <span className="whitespace-nowrap">English</span>
          {locale === "en" && <span className="ml-auto">✓</span>}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
