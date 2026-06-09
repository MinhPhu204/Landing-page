"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, MotionValue } from "framer-motion"
import { cn } from "@workspace/ui/lib/utils"

interface ScrollTextRevealProps {
  text: string
  className?: string
  wordClassName?: string
}

export function ScrollTextReveal({
  text,
  className,
  wordClassName,
}: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 45%"],
  })

  const words = text.split(" ")

  return (
    <p
      ref={containerRef}
      className={cn("flex flex-wrap gap-x-2 gap-y-1", className)}
    >
      {words.map((word, i) => {
        // Tính toán thời điểm bắt đầu và kết thúc sáng lên của từng từ
        // Mỗi từ sẽ chiếm một tỷ lệ (progress) nhất định trong tổng thời gian
        const start = i / words.length
        const end = start + 1 / words.length

        return (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[start, end]}
            className={wordClassName}
          >
            {word}
          </Word>
        )
      })}
    </p>
  )
}

interface WordProps {
  children: string
  progress: MotionValue<number>
  range: [number, number]
  className?: string
}

function Word({ children, progress, range, className }: WordProps) {
  // Biến đổi độ sáng (opacity) từ 0.2 (mờ) sang 1 (sáng rõ)
  // dựa trên giá trị scrollYProgress chạy từ range[0] đến range[1]
  const opacity = useTransform(progress, range, [0.2, 1])

  return (
    <span className="relative">
      {/* Lớp nền mờ bên dưới */}
      <span className={cn("absolute opacity-20", className)}>{children}</span>
      {/* Lớp sáng rõ hiện dần lên bên trên */}
      <motion.span
        style={{ opacity }}
        className={cn("text-foreground", className)}
      >
        {children}
      </motion.span>
    </span>
  )
}
