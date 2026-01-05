'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight, Award, Wrench, Users } from 'lucide-react'
import Link from 'next/link'
import { fadeInUp, slideInLeft, slideInRight, staggerContainer, viewportSettings } from '@/lib/animations'
import Button from '@/components/ui/Button'

const credentials = [
  { icon: Award, label: 'UTI Graduates', description: 'Factory-trained technicians' },
  { icon: Wrench, label: 'Racing Experience', description: 'Performance-driven expertise' },
  { icon: Users, label: 'Founded 2024', description: 'By enthusiasts, for enthusiasts' },
]

export default function AboutPreview() {
  return (
    <section className="py-24 bg-bpm-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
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
              Our Story
            </motion.span>

            <motion.h2
              className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-white mb-6"
              variants={fadeInUp}
            >
              FOUNDED BY ENTHUSIASTS,
              <br />
              <span className="text-gradient">FOR ENTHUSIASTS</span>
            </motion.h2>

            <motion.p
              className="text-lg text-bpm-text-secondary leading-relaxed mb-6"
              variants={fadeInUp}
            >
              Bluegrass Precision Motorwerks was founded in 2024 by Joe Tutewiler and Kevin Adams,
              two passionate automotive professionals who saw a need for world-class exotic vehicle
              service in Central Kentucky.
            </motion.p>

            <motion.p
              className="text-lg text-bpm-text-secondary leading-relaxed mb-8"
              variants={fadeInUp}
            >
              With backgrounds in professional racing and factory-level training from UTI,
              our team brings a unique combination of hands-on experience and technical expertise
              to every vehicle we service.
            </motion.p>

            {/* Credentials */}
            <motion.div
              className="grid grid-cols-3 gap-4 mb-8"
              variants={fadeInUp}
            >
              {credentials.map((cred) => (
                <div key={cred.label} className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-bpm-card border border-glass-border flex items-center justify-center">
                    <cred.icon size={20} className="text-bpm-gold" />
                  </div>
                  <p className="font-display text-sm text-white">{cred.label}</p>
                  <p className="text-xs text-bpm-text-muted">{cred.description}</p>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Button href="/about" variant="secondary" icon={<ArrowRight size={18} />}>
                Meet the Team
              </Button>
            </motion.div>
          </motion.div>

          {/* Image Column */}
          <motion.div
            className="relative"
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden glass-card">
              <Image
                src="/images/shop/shop-1.jpg"
                alt="Bluegrass Precision Motorwerks Shop"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-2 border-b-2 border-bpm-red/30 rounded-bl-lg" />
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-bpm-gold/30 rounded-tr-lg" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
