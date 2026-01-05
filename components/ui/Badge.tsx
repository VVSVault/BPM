'use client'

import { motion } from 'framer-motion'
import { fadeIn } from '@/lib/animations'
import { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'gold' | 'red' | 'outline'
  size?: 'sm' | 'md'
  className?: string
  animate?: boolean
}

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  animate = true,
}: BadgeProps) {
  const variants = {
    default: 'bg-glass-bg border-glass-border text-bpm-text-secondary',
    gold: 'bg-bpm-gold/10 border-bpm-gold/30 text-bpm-gold',
    red: 'bg-bpm-red/10 border-bpm-red/30 text-bpm-red',
    outline: 'bg-transparent border-glass-border-hover text-bpm-text-primary',
  }

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-xs',
  }

  const classes = `inline-flex items-center gap-1.5 rounded-full border font-body font-medium tracking-wider uppercase ${variants[variant]} ${sizes[size]} ${className}`

  if (animate) {
    return (
      <motion.span
        className={classes}
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {children}
      </motion.span>
    )
  }

  return <span className={classes}>{children}</span>
}
