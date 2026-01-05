'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Check } from 'lucide-react'
import { fadeInUp, slideInLeft, staggerContainer, viewportSettings } from '@/lib/animations'
import { LEONARDO_BRANDS } from '@/lib/constants'
import Button from '@/components/ui/Button'

export default function LeonardoDiagnostic() {
  return (
    <section className="py-24 bg-bpm-dark-secondary relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-bpm-red/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <motion.div
            className="relative"
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden glass-card">
              <Image
                src="/images/leonardo-1.jpg"
                alt="Leonardo Diagnostic System"
                fill
                className="object-cover object-bottom"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-bpm-red/20 to-bpm-gold/20 rounded-lg blur-xl opacity-50 -z-10" />
            </div>

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-4 -right-4 md:bottom-6 md:right-6 bg-bpm-card border border-glass-border rounded-lg px-4 py-3 shadow-xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <span className="text-xs font-body font-semibold tracking-wider uppercase text-bpm-gold">
                Industry Standard
              </span>
            </motion.div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <motion.span
              className="inline-block text-xs font-body font-semibold tracking-[0.2em] uppercase text-bpm-red mb-4"
              variants={fadeInUp}
            >
              Advanced Diagnostics
            </motion.span>

            <motion.h2
              className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-white mb-6"
              variants={fadeInUp}
            >
              LEONARDO DIAGNOSTIC SYSTEM
            </motion.h2>

            <motion.p
              className="text-lg text-bpm-text-secondary leading-relaxed mb-6"
              variants={fadeInUp}
            >
              The Leonardo Diagnostic Tool is the industry standard for high-end sports cars.
              Before BPM, Lexington exotic owners had to travel 2+ hours to Louisville,
              Nashville, or Columbus for dealer-level diagnostics.
            </motion.p>

            <motion.p
              className="text-lg text-white font-medium mb-8"
              variants={fadeInUp}
            >
              Now, world-class service is local.
            </motion.p>

            {/* Covered brands list */}
            <motion.div className="mb-8" variants={fadeInUp}>
              <h4 className="text-sm font-body font-semibold tracking-wider uppercase text-bpm-text-muted mb-4">
                Covered Brands
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {LEONARDO_BRANDS.map((brand) => (
                  <div key={brand} className="flex items-center gap-2">
                    <Check size={16} className="text-bpm-gold flex-shrink-0" />
                    <span className="text-bpm-text-secondary text-sm">{brand}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Button href="/services#diagnostics">
                Learn More About Our Diagnostics
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
