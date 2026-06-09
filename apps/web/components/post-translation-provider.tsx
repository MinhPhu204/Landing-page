"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface PostTranslationContextValue {
  translationKey: string | null
  setTranslationKey: (key: string | null) => void
}

const PostTranslationContext = createContext<PostTranslationContextValue>({
  translationKey: null,
  setTranslationKey: () => {},
})

/** Place this once in the root layout so all children can access it. */
export function PostTranslationProvider({ children }: { children: ReactNode }) {
  const [translationKey, setTranslationKey] = useState<string | null>(null)

  return (
    <PostTranslationContext.Provider
      value={{ translationKey, setTranslationKey }}
    >
      {children}
    </PostTranslationContext.Provider>
  )
}

export function usePostTranslation() {
  return useContext(PostTranslationContext)
}
