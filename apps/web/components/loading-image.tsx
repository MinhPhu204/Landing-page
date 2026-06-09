"use client"

import { useState } from "react"
import Image, { ImageProps } from "next/image"

interface LoadingImageProps extends Omit<ImageProps, "onLoad"> {
  containerClassName?: string
}

export default function LoadingImage({
  containerClassName = "",
  className = "",
  alt,
  ...props
}: LoadingImageProps) {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className={`relative h-full w-full ${containerClassName}`}>
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/5">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
        </div>
      )}
      <Image
        alt={alt}
        onLoad={() => setIsLoading(false)}
        className={`${className} transition-opacity duration-300 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
        {...props}
      />
    </div>
  )
}
