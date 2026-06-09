import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { Button } from "@workspace/ui/components/button"

export default async function NotFound() {
  const t = await getTranslations("NotFound")

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-32 text-center">
      <p className="text-sm font-semibold tracking-widest text-primary uppercase">
        404
      </p>
      <h1 className="mt-4 text-3xl font-bold md:text-4xl">{t("title")}</h1>
      <p className="mt-4 max-w-md text-muted-foreground">{t("description")}</p>
      <Button asChild className="mt-8">
        <Link href="/">{t("home")}</Link>
      </Button>
    </div>
  )
}
