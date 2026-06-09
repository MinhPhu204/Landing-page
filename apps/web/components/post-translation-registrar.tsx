"use client"

import { useEffect } from "react"
import { usePostTranslation } from "./post-translation-provider"

export function PostTranslationRegistrar({
  translationKey,
}: {
  translationKey: string | null
}): null {
  const { setTranslationKey } = usePostTranslation()

  useEffect(() => {
    setTranslationKey(translationKey)
    // Clear it when leaving the post page
    return () => setTranslationKey(null)
  }, [translationKey, setTranslationKey])

  return null
}
