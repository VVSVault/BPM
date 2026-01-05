'use client'

import { motion } from 'framer-motion'
import { Star, Shield, Cpu, Clock, Phone } from 'lucide-react'
import { fadeIn, staggerContainer, viewportSettings } from '@/lib/animations'
import { CONTACT } from '@/lib/constants'

const trustItems = [
  { icon: Star, text: '5-Star Rated', highlight: true },
  { icon: Shield, text: 'BBB Accredited' },
  { icon: Cpu, text: 'Dealer-Level Diagnostics' },
  { icon: Clock, text: 'Same-Day Service' },
]

export default function TrustBar() {
  return (
    <section className="bg-bpm-dark-secondary border-y border-glass-border">
      <motion.div
        className="container mx-auto px-4 lg:px-8 py-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
      >
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              className="flex items-center gap-2 text-bpm-text-secondary hover:text-white transition-colors group"
              variants={fadeIn}
            >
              <item.icon
                size={18}
                className={`${item.highlight ? 'text-bpm-gold' : 'text-bpm-gold'} group-hover:scale-110 transition-transform`}
              />
              <span className="font-body text-sm font-medium whitespace-nowrap">
                {item.text}
              </span>
            </motion.div>
          ))}
          <motion.a
            href={CONTACT.phoneLink}
            className="flex items-center gap-2 text-bpm-text-secondary hover:text-white transition-colors group"
            variants={fadeIn}
          >
            <Phone
              size={18}
              className="text-bpm-gold group-hover:scale-110 transition-transform"
            />
            <span className="font-body text-sm font-medium whitespace-nowrap">
              {CONTACT.phone}
            </span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}
