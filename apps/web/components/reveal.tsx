"use client"

import { useReveal } from "@/hooks/use-reveal"
import { type HTMLAttributes } from "react"

type Direction = "up" | "down" | "left" | "right" | "none"

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  /** Hướng element trượt vào từ (default: up) */
  direction?: Direction
  /** Delay trước khi bắt đầu animation (ms) */
  delay?: number
  /** Thời gian animation (ms) */
  duration?: number
  /** Phần trăm element phải hiển thị để trigger */
  threshold?: number
  children: React.ReactNode
}

const directionStyles: Record<Direction, string> = {
  up: "translate-y-8",
  down: "-translate-y-8",
  left: "translate-x-8",
  right: "-translate-x-8",
  none: "",
}

/**
 * Bọc bất kỳ element nào để có hiệu ứng fade + trượt vào khi scroll đến.
 *
 * @example
 * <Reveal direction="up" delay={100}>
 *   <MyComponent />
 * </Reveal>
 */
export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 600,
  threshold = 0.15,
  className = "",
  ...props
}: RevealProps) {
  const { ref, isVisible } = useReveal({ threshold })

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
      className={[
        "transition-all ease-out",
        isVisible
          ? "translate-x-0 translate-y-0 opacity-100"
          : `opacity-0 ${directionStyles[direction]}`,
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  )
}
