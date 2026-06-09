"use client"

import IconZalo from "./icons/icon-zalo"
import { useState } from "react"
import { Headset, MessageCircle, Phone } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import { useTranslations } from "next-intl"

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false)
  const t = useTranslations("FloatingContact")

  return (
    <div className="fixed right-6 bottom-6 z-50 flex flex-col items-end gap-3">
      {/* Expanded Options */}
      <div
        className={cn(
          "flex origin-bottom flex-col gap-3 transition-all duration-300 ease-in-out",
          isOpen
            ? "pointer-events-auto mb-2 scale-100 opacity-100"
            : "pointer-events-none mb-0 scale-90 opacity-0"
        )}
      >
        <a
          href="tel:+84909899267"
          className="flex items-center gap-3 rounded-full border border-gray-100 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-xl transition-transform hover:-translate-y-1 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
        >
          <span>{t("hotline")}: 0909.899.267</span>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600 shadow-sm dark:bg-green-900/50 dark:text-green-400">
            <Phone size={18} className="animate-pulse" />
          </div>
        </a>

        <a
          href="https://zalo.me/0909899267"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-full border border-gray-100 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-xl transition-transform hover:-translate-y-1 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
        >
          <span>{t("zalo")}</span>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-[#0068FF] shadow-sm dark:bg-blue-900/50 dark:text-blue-400">
            <IconZalo className="h-5 w-5 fill-current" />
          </div>
        </a>

        <a
          href="https://m.me/klerp"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-full border border-gray-100 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-xl transition-transform hover:-translate-y-1 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
        >
          <span>{t("chat")}</span>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-600 shadow-sm dark:bg-pink-900/50 dark:text-pink-400">
            <MessageCircle size={18} />
          </div>
        </a>
      </div>

      {/* Main Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex h-14 items-center gap-3 overflow-hidden rounded-full border border-white/20 bg-primary px-6 text-primary-foreground shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95"
      >
        <div className="absolute inset-0 bg-white/10 opacity-0 transition-opacity group-hover:opacity-100"></div>
        <span className="relative text-base font-bold tracking-wide">
          {t("toggle")}
        </span>
        <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-primary-foreground transition-transform group-hover:rotate-12">
          <Headset size={20} className={cn(isOpen ? "" : "animate-pulse")} />
        </div>

        {/* Subtle shimmer */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_2s_infinite]"></div>
      </button>
    </div>
  )
}
