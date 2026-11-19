import React from 'react'
import { motion } from 'framer-motion'

const EASE = [0.23, 1, 0.32, 1] as const

export function GlassIconButton({
  children,
  label,
  large,
  reduce,
  tone,
  pressed,
  onClick,
}: {
  children: React.ReactNode
  label: string
  large?: boolean
  reduce: boolean | null
  tone: 'dark' | 'light'
  pressed?: boolean
  onClick?: () => void
}) {
  return (
    <motion.button
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
      onPointerDownCapture={(e) => e.stopPropagation()}
      whileTap={reduce ? undefined : { scale: 0.92 }}
      transition={{ duration: 0.12, ease: EASE }}
      className={`flex items-center justify-center rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 ${
        large ? 'h-14 w-14' : 'h-11 w-11'
      } ${
        tone === 'dark'
          ? 'hover:bg-white/10 focus-visible:ring-white/80'
          : 'hover:bg-neutral-900/10 focus-visible:ring-neutral-900/50'
      }`}
    >
      {children}
    </motion.button>
  )
}
