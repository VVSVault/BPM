'use client'

import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer, viewportSettings } from '@/lib/animations'

interface SectionHeaderProps {
  label?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  align = 'center',
  className = '',
}: SectionHeaderProps) {
  const alignStyles = {
    left: 'text-left',
    center: 'text-center mx-auto',
  }

  return (
    <motion.div
      className={`max-w-3xl ${alignStyles[align]} ${className}`}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
    >
      {label && (
        <motion.span
          className="inline-block text-xs font-body font-semibold tracking-[0.2em] uppercase text-bpm-red mb-4"
          variants={fadeInUp}
        >
          {label}
        </motion.span>
      )}
      <motion.h2
        className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-white mb-4"
        variants={fadeInUp}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          className="text-lg text-bpm-text-secondary leading-relaxed"
          variants={fadeInUp}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
