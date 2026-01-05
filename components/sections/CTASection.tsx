'use client'

import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { fadeInUp, staggerContainer, viewportSettings } from '@/lib/animations'
import { CONTACT } from '@/lib/constants'
import Button from '@/components/ui/Button'

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Animated gradient accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-bpm-red/20 rounded-full blur-[128px] animate-pulse-slow" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-bpm-gold/10 rounded-full blur-[128px] animate-pulse-slow" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          <motion.h2
            className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-white mb-6"
            variants={fadeInUp}
          >
            READY TO EXPERIENCE
            <br />
            <span className="text-gradient-gold">THE DIFFERENCE?</span>
          </motion.h2>

          <motion.p
            className="text-lg text-bpm-text-secondary mb-10"
            variants={fadeInUp}
          >
            Schedule your service today or give us a call. Our team is ready to provide
            the exceptional care your vehicle deserves.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            variants={fadeInUp}
          >
            <Button href={CONTACT.bookingLink} external size="lg">
              Schedule Service
            </Button>
            <Button
              href={CONTACT.phoneLink}
              variant="outline"
              size="lg"
              icon={<Phone size={18} />}
              iconPosition="left"
            >
              Call {CONTACT.phone}
            </Button>
          </motion.div>

          {/* Hours reminder */}
          <motion.p
            className="mt-8 text-sm text-bpm-text-muted"
            variants={fadeInUp}
          >
            Monday - Friday: {CONTACT.hours.weekday} | {CONTACT.address.city}, {CONTACT.address.state}
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
