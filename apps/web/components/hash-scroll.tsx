"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

export const HashScroll = () => {
  const pathname = usePathname()

  useEffect(() => {
    const handleHashScroll = () => {
      const hash = window.location.hash
      if (hash) {
        const id = hash.substring(1)
        const element = document.getElementById(id)

        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ behavior: "smooth" })
          }, 100)
        }
      }
    }
    handleHashScroll()
    window.addEventListener("hashchange", handleHashScroll)
    return () => window.removeEventListener("hashchange", handleHashScroll)
  }, [pathname])

  return null
}
