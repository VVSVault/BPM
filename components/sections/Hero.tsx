'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ChevronDown, Phone } from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import { CONTACT } from '@/lib/constants'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {/* Hero Image */}
        <Image
          src="/images/hero-bg.jpg"
          alt="Exotic vehicle at Bluegrass Precision Motorwerks"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-bpm-dark/60" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-bpm-dark/40 via-transparent to-bpm-dark" />

        {/* Noise Overlay */}
        <div className="absolute inset-0 noise-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 pt-24 pb-16">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="mb-8">
            <Badge variant="outline" animate={false}>
              Central Kentucky&apos;s Premier Exotic Specialist
            </Badge>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight mb-6"
            variants={fadeInUp}
          >
            <span className="text-white">BLUEGRASS</span>
            <br />
            <span className="text-gradient">PRECISION MOTORWERKS</span>
          </motion.h1>

          {/* Subtitle - Brand names */}
          <motion.p
            className="font-display text-lg sm:text-xl md:text-2xl tracking-[0.3em] text-bpm-text-secondary mb-8"
            variants={fadeInUp}
          >
            FERRARI &bull; LAMBORGHINI &bull; McLAREN &bull; PORSCHE
          </motion.p>

          {/* Description */}
          <motion.p
            className="font-body text-lg text-bpm-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
            variants={fadeInUp}
          >
            Factory-trained technicians with dealer-level diagnostic capabilities.
            From routine maintenance to complex repairs, your exotic and European
            vehicle deserves nothing less than precision.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            variants={fadeInUp}
          >
            <Button href={CONTACT.bookingLink} external size="lg">
              Schedule Service
            </Button>
            <Button
              href={CONTACT.phoneLink}
              variant="secondary"
              size="lg"
              icon={<Phone size={18} />}
              iconPosition="left"
            >
              {CONTACT.phone}
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown size={32} className="text-bpm-text-muted" />
        </motion.div>
      </motion.div>
    </section>
  )
}
