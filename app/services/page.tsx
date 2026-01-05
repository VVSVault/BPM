'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Wrench, Cpu, Gauge, Star, Check, ArrowRight } from 'lucide-react'
import { fadeInUp, staggerContainer, viewportSettings } from '@/lib/animations'
import { SERVICES, CONTACT } from '@/lib/constants'
import SectionHeader from '@/components/ui/SectionHeader'
import Button from '@/components/ui/Button'
import CTASection from '@/components/sections/CTASection'

const iconMap = {
  Wrench,
  Cpu,
  Gauge,
  Star,
}

const serviceImages = [
  '/images/shop/shop-1.jpg',
  '/images/shop/shop-2.jpg',
  '/images/shop/shop-3.jpg',
  '/images/shop/shop-4.jpg',
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-bpm-dark relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-50" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            className="max-w-3xl"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              className="inline-block text-xs font-body font-semibold tracking-[0.2em] uppercase text-bpm-red mb-4"
              variants={fadeInUp}
            >
              Our Services
            </motion.span>
            <motion.h1
              className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight text-white mb-6"
              variants={fadeInUp}
            >
              COMPREHENSIVE CARE FOR YOUR VEHICLE
            </motion.h1>
            <motion.p
              className="text-xl text-bpm-text-secondary leading-relaxed"
              variants={fadeInUp}
            >
              From routine maintenance to complex diagnostics and performance upgrades,
              we deliver factory-level service for your exotic and European vehicle.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail Sections */}
      {SERVICES.map((service, index) => {
        const IconComponent = iconMap[service.icon as keyof typeof iconMap]
        const isEven = index % 2 === 0

        return (
          <section
            key={service.id}
            id={service.id}
            className={`py-24 ${isEven ? 'bg-bpm-dark' : 'bg-bpm-dark-secondary'}`}
          >
            <div className="container mx-auto px-4 lg:px-8">
              <motion.div
                className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportSettings}
              >
                {/* Content */}
                <motion.div
                  className={isEven ? 'lg:order-1' : 'lg:order-2'}
                  variants={fadeInUp}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-lg bg-bpm-red/10 border border-bpm-red/20 flex items-center justify-center">
                      <IconComponent size={28} className="text-bpm-red" />
                    </div>
                    <h2 className="font-display text-4xl md:text-5xl tracking-tight text-white">
                      {service.title.toUpperCase()}
                    </h2>
                  </div>

                  <p className="text-lg text-bpm-text-secondary leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4 mb-8">
                    {service.items.map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <Check size={18} className="text-bpm-gold flex-shrink-0" />
                        <span className="text-white">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    href={CONTACT.bookingLink}
                    external
                    icon={<ArrowRight size={18} />}
                  >
                    Schedule {service.title}
                  </Button>
                </motion.div>

                {/* Service Image */}
                <motion.div
                  className={isEven ? 'lg:order-2' : 'lg:order-1'}
                  variants={fadeInUp}
                >
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden glass-card">
                    <Image
                      src={serviceImages[index]}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </section>
        )
      })}

      {/* CTA Section */}
      <CTASection />
    </>
  )
}
