'use client'

import { motion } from 'framer-motion'
import { Wrench, Cpu, Gauge, Star, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { fadeInUp, staggerContainer, viewportSettings } from '@/lib/animations'
import { SERVICES } from '@/lib/constants'
import SectionHeader from '@/components/ui/SectionHeader'

const iconMap = {
  Wrench,
  Cpu,
  Gauge,
  Star,
}

interface ServiceCardProps {
  id: string
  title: string
  icon: string
  items: string[]
  description: string
}

function ServiceCard({ id, title, icon, items, description }: ServiceCardProps) {
  const IconComponent = iconMap[icon as keyof typeof iconMap]

  return (
    <motion.div variants={fadeInUp}>
      <Link href={`/services#${id}`}>
        <motion.div
          className="h-full glass-card rounded-lg p-6 md:p-8 group cursor-pointer"
          whileHover={{
            y: -8,
            borderColor: 'rgba(196, 30, 58, 0.5)',
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Icon */}
          <div className="mb-6">
            <div className="w-12 h-12 rounded-lg bg-bpm-red/10 border border-bpm-red/20 flex items-center justify-center group-hover:bg-bpm-red/20 transition-colors">
              <IconComponent size={24} className="text-bpm-red" />
            </div>
          </div>

          {/* Title */}
          <h3 className="font-display text-2xl tracking-tight text-white mb-3 group-hover:text-bpm-red transition-colors">
            {title}
          </h3>

          {/* Description */}
          <p className="text-bpm-text-secondary text-sm leading-relaxed mb-4">
            {description}
          </p>

          {/* Service items */}
          <ul className="space-y-2 mb-6">
            {items.map((item) => (
              <li
                key={item}
                className="text-bpm-text-muted text-sm flex items-center gap-2"
              >
                <span className="w-1 h-1 rounded-full bg-bpm-gold" />
                {item}
              </li>
            ))}
          </ul>

          {/* Link */}
          <div className="flex items-center gap-2 text-bpm-red text-sm font-medium group-hover:gap-3 transition-all">
            <span>Learn More</span>
            <ArrowRight size={16} />
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

export default function ServicesOverview() {
  return (
    <section className="py-24 bg-bpm-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          label="What We Do"
          title="COMPREHENSIVE SERVICES"
          subtitle="From routine maintenance to complex diagnostics and performance upgrades, we deliver dealer-level service for your exotic and European vehicle."
        />

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
