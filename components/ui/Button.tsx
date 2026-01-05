'use client'

import { motion } from 'framer-motion'
import { buttonHover } from '@/lib/animations'
import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
  className?: string
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
  external?: boolean
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  icon,
  iconPosition = 'right',
  fullWidth = false,
  external = false,
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-body font-semibold tracking-wide transition-all duration-300 rounded-sm'

  const variants = {
    primary: 'bg-bpm-red hover:bg-bpm-red-hover text-white glow-red hover:shadow-lg',
    secondary: 'bg-bpm-card hover:bg-bpm-elevated text-white border border-glass-border hover:border-glass-border-hover',
    outline: 'bg-transparent border-2 border-bpm-red text-bpm-red hover:bg-bpm-red hover:text-white',
    ghost: 'bg-transparent text-bpm-text-secondary hover:text-white hover:bg-glass-bg',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-3',
  }

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="flex-shrink-0">{icon}</span>}
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        variants={buttonHover}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      onClick={onClick}
      className={classes}
      variants={buttonHover}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
    >
      {content}
    </motion.button>
  )
}
