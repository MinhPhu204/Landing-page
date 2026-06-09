import LoadingImage from "./loading-image"

export interface TeamCardProps {
  name: string
  title: string
  bio: string
  imageUrl: string
  imageAlt: string
  isActive?: boolean
  socials?: {
    linkedin?: string
    github?: string
    twitter?: string
    mail?: string
  }
}

export function TeamCard({
  name,
  title,
  bio,
  imageUrl,
  imageAlt,
  isActive = false,
}: TeamCardProps) {
  return (
    <div className="glass-card group flex h-full flex-col rounded-2xl border border-foreground/5 p-8 transition-all duration-300 hover:border-primary/40">
      <div
        className={`relative mx-auto mb-6 h-32 w-32 overflow-hidden rounded-full border-2 p-1 transition-all duration-300 ${
          isActive
            ? "border-primary"
            : "border-primary/20 group-hover:border-primary"
        }`}
      >
        <LoadingImage
          src={imageUrl}
          alt={imageAlt}
          width={128}
          height={128}
          className={`h-full w-full rounded-full object-cover transition-all duration-500 ${
            isActive ? "grayscale-0" : "grayscale group-hover:grayscale-0"
          }`}
          sizes="128px"
        />
      </div>
      <h3 className="text-gradient-gold mb-1 text-2xl font-bold">{name}</h3>
      <p className="mb-4 text-xs font-bold tracking-widest text-primary uppercase">
        {title}
      </p>
      <p className="mb-6 flex-1 text-sm font-light text-muted-foreground">
        {bio}
      </p>
    </div>
  )
}
