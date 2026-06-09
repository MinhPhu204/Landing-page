"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isFirstMount = useRef(true)

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false
      return
    }

    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname])

  return <div>{children}</div>
}
