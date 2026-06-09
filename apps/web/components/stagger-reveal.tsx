"use client"

import { ReactNode } from "react"
import { motion, HTMLMotionProps } from "framer-motion"

interface StaggerContainerProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  staggerDelay?: number

  once?: boolean
  className?: string
}

export function StaggerContainer({
  children,
  staggerDelay = 0.1,
  once = true,
  className,
  ...props
}: StaggerContainerProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.1, // Chờ 1 chút trước khi bắt đầu
      },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-10%" }} // Kích hoạt khi phần tử vào khung hình 10%
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

interface StaggerItemProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  className?: string
  yOffset?: number
}

export function StaggerItem({
  children,
  className,
  yOffset = 30,
  ...props
}: StaggerItemProps) {
  const itemVariants: import("framer-motion").Variants = {
    hidden: {
      opacity: 0,
      y: yOffset,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <motion.div variants={itemVariants} className={className} {...props}>
      {children}
    </motion.div>
  )
}
