import { Variants } from 'framer-motion'

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export const cardHover: Variants = {
  rest: {
    y: 0,
    boxShadow: '0 0 0 rgba(196, 30, 58, 0)',
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  hover: {
    y: -8,
    boxShadow: '0 20px 40px rgba(196, 30, 58, 0.15)',
    borderColor: 'rgba(196, 30, 58, 0.5)',
    transition: { duration: 0.3, ease: 'easeOut' as const },
  },
}

export const buttonHover: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.02 },
  tap: { scale: 0.98 },
}

export const linkUnderline: Variants = {
  rest: { width: 0 },
  hover: { width: '100%', transition: { duration: 0.3, ease: 'easeOut' as const } },
}

export const viewportSettings = {
  once: true,
  margin: '-100px',
}
