import { Locale } from "next-intl"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { SolutionDetail } from "@/components/solution-detail"

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({
    locale: locale as Locale,
    namespace: "ProjectSolution",
  })
  return { title: t("title"), description: t("description") }
}

export default async function ProjectManagementPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale as Locale)
  return <SolutionDetail namespace="ProjectSolution" />
}
