import { LucideIcon, ArrowRight } from "lucide-react"
import { Link } from "@/i18n/navigation"
import type { ComponentProps } from "react"

export interface FeatureCardProps {
  title: string
  description: string
  IconMain: LucideIcon
  IconBg: LucideIcon
  href?: ComponentProps<typeof Link>["href"]
  ctaText?: string
}

export function FeatureCard({
  title,
  description,
  IconMain,
  IconBg,
  href,
  ctaText,
}: FeatureCardProps) {
  const content = (
    <div className="glass-card group relative flex h-full flex-col overflow-hidden rounded-xl p-6 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:border-primary/50 hover:bg-primary/5 hover:shadow-[0_0_30px_hsl(var(--primary)/0.15)]">
      <div className="absolute top-0 right-0 p-4 opacity-10 transition-all duration-500 group-hover:scale-110 group-hover:text-primary">
        <IconBg className="h-16 w-16" strokeWidth={1.5} />
      </div>
      <div className="mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-background text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <IconMain className="h-5 w-5" />
      </div>
      <h3 className="mb-2 text-lg font-bold text-foreground">{title}</h3>
      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      {ctaText && (
        <div className="mt-4 flex -translate-y-2 items-center text-sm font-semibold text-primary opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          {ctaText}{" "}
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      )}
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {content}
      </Link>
    )
  }

  return content
}
