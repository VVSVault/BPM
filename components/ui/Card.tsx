'use client'

import { motion } from 'framer-motion'
import { fadeInUp, viewportSettings } from '@/lib/animations'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
  animate?: boolean
}

export default function Card({
  children,
  className = '',
  hover = true,
  padding = 'md',
  animate = true,
}: CardProps) {
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  const baseStyles = `glass-card rounded-lg ${paddingStyles[padding]} ${className}`
  const hoverStyles = hover ? 'glass-card-hover cursor-pointer hover:-translate-y-2 hover:border-bpm-red/50 hover:shadow-lg hover:shadow-bpm-red/10 transition-all duration-300' : ''

  if (animate) {
    return (
      <motion.div
        className={`${baseStyles} ${hoverStyles}`}
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={`${baseStyles} ${hoverStyles}`}>
      {children}
    </div>
  )
}
