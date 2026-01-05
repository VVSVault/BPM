'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { allPartners } from '@/lib/partners'
import { fadeInUp, staggerContainer, viewportSettings } from '@/lib/animations'

export default function PartnersStrip() {
  return (
    <section className="py-16 bg-bpm-dark-secondary border-y border-white/5">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="flex flex-col items-center"
        >
          <motion.span
            variants={fadeInUp}
            className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-bpm-text-muted mb-8"
          >
            Official Dealer & Partner
          </motion.span>

          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center justify-items-center w-full max-w-4xl"
          >
            {allPartners.map((partner) => {
              const scale = partner.scale || 1
              return (
                <div
                  key={partner.id}
                  className="relative h-12 w-full flex items-center justify-center group"
                >
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={Math.round(120 * scale)}
                    height={Math.round(48 * scale)}
                    className="object-contain w-auto opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                    style={{ maxHeight: `${40 * scale}px` }}
                  />
                </div>
              )
            })}
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-8">
            <Link
              href="/performance"
              className="inline-flex items-center gap-2 text-sm font-body font-medium text-bpm-text-secondary hover:text-white transition-colors group"
            >
              Explore Performance Upgrades
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
