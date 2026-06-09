import Image from "next/image"

export const Logo = () => (
  <div className="flex items-center justify-center transition-all hover:opacity-90">
    <div className="relative h-10 w-44 sm:h-12 sm:w-52 md:h-14 md:w-64">
      <Image
        src="/logo/logo-light-full.png"
        alt="Kim Long Soft"
        className="object-contain"
        width={150}
        height={80}
      />
    </div>
  </div>
)
