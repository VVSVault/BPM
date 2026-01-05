'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Check, ArrowRight, Wrench, Gauge, Shield, CircleDot } from 'lucide-react'
import { fadeInUp, staggerContainer, viewportSettings } from '@/lib/animations'
import { wheelDealers, lubricantPartners } from '@/lib/partners'
import { CONTACT } from '@/lib/constants'
import Button from '@/components/ui/Button'
import CTASection from '@/components/sections/CTASection'

const services = [
  {
    icon: Gauge,
    title: 'Custom Fitment Consultation',
    description: 'Expert guidance on sizing, offset, and style selection',
  },
  {
    icon: Wrench,
    title: 'Professional Mounting',
    description: 'Precision mounting with proper torque specifications',
  },
  {
    icon: CircleDot,
    title: 'Balancing & TPMS',
    description: 'Road force balancing and sensor programming',
  },
  {
    icon: Shield,
    title: 'Wheel Alignment',
    description: '4-wheel alignment to protect your investment',
  },
]

export default function PerformancePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-40 pb-20 bg-bpm-dark relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-50" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              className="inline-block text-xs font-body font-semibold tracking-[0.2em] uppercase text-bpm-gold mb-4 px-4 py-2 rounded-full bg-bpm-gold/10 border border-bpm-gold/20"
              variants={fadeInUp}
            >
              Authorized Dealer
            </motion.span>
            <motion.h1
              className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight text-white mb-6"
              variants={fadeInUp}
            >
              PERFORMANCE WHEELS & UPGRADES
            </motion.h1>
            <motion.p
              className="text-xl text-bpm-text-secondary leading-relaxed mb-8 max-w-2xl mx-auto"
              variants={fadeInUp}
            >
              Official dealer of HRE, Vossen, and fifteen52 in Central Kentucky.
              Transform your vehicle with custom forged wheels and professional installation.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Button
                href={CONTACT.bookingLink}
                external
                size="lg"
                icon={<ArrowRight size={18} />}
              >
                Request Consultation
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Wheel Dealers Section */}
      <section className="py-24 bg-bpm-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <motion.div className="text-center mb-16" variants={fadeInUp}>
              <span className="inline-block text-xs font-body font-semibold tracking-[0.2em] uppercase text-bpm-red mb-4">
                Official Wheel Dealers
              </span>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight text-white mb-4">
                FORGED FOR PERFORMANCE
              </h2>
              <p className="text-lg text-bpm-text-secondary max-w-2xl mx-auto">
                We partner with the world&apos;s finest wheel manufacturers to bring you
                unmatched quality, style, and performance.
              </p>
            </motion.div>

            {/* Featured HRE Card */}
            <motion.div variants={fadeInUp} className="mb-8">
              <div className="glass-card rounded-2xl p-8 md:p-10 border-bpm-gold/30 hover:border-bpm-gold/50 transition-colors">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-bpm-gold/20 text-bpm-gold border border-bpm-gold/30">
                        Premium Partner
                      </span>
                      <span className="text-xs text-bpm-text-muted uppercase tracking-wider">
                        {wheelDealers[0].dealerBadge}
                      </span>
                    </div>
                    <div className="h-16 mb-6">
                      <Image
                        src={wheelDealers[0].logo}
                        alt={wheelDealers[0].name}
                        width={200}
                        height={64}
                        className="object-contain h-full w-auto"
                      />
                    </div>
                    <p className="font-display text-xl text-bpm-gold mb-4">
                      {wheelDealers[0].tagline}
                    </p>
                    <p className="text-bpm-text-secondary mb-6">
                      {wheelDealers[0].description}
                    </p>
                    <ul className="space-y-3 mb-6">
                      {wheelDealers[0].features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-sm text-bpm-text-secondary">
                          <Check size={18} className="text-bpm-gold flex-shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {wheelDealers[0].wheelTypes.map((type) => (
                        <span
                          key={type}
                          className="inline-block px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-bpm-text-muted"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-bpm-text-muted">
                      Starting from <span className="text-white font-semibold">{wheelDealers[0].priceRange}</span>
                    </p>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="relative w-full aspect-square max-w-md rounded-2xl overflow-hidden">
                      <Image
                        src="/images/partners/hre-wheels.jpg"
                        alt="HRE Performance Wheels"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Other Wheel Dealers */}
            <div className="grid md:grid-cols-2 gap-8">
              {wheelDealers.slice(1).map((dealer) => {
                const isFifteen52 = dealer.id === 'fifteen52'
                return (
                <motion.div key={dealer.id} variants={fadeInUp}>
                  <div className="glass-card rounded-2xl p-8 h-full hover:border-white/20 transition-colors">
                    <div className="flex items-center justify-between mb-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-white/10 text-white border border-white/20">
                        {dealer.dealerBadge}
                      </span>
                    </div>
                    <div className="h-12 mb-6 flex items-center">
                      <Image
                        src={dealer.logo}
                        alt={dealer.name}
                        width={isFifteen52 ? 300 : 160}
                        height={isFifteen52 ? 300 : 48}
                        className={isFifteen52 ? "object-contain w-48" : "object-contain h-full w-auto"}
                      />
                    </div>
                    <p className="font-display text-lg text-bpm-silver mb-3">
                      {dealer.tagline}
                    </p>
                    <p className="text-sm text-bpm-text-secondary mb-6">
                      {dealer.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {dealer.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-bpm-text-secondary">
                          <Check size={16} className="text-bpm-red flex-shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {dealer.wheelTypes.slice(0, 3).map((type) => (
                        <span
                          key={type}
                          className="inline-block px-2 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-bpm-text-muted"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-bpm-text-muted">
                      Starting from <span className="text-white font-medium">{dealer.priceRange}</span>
                    </p>
                  </div>
                </motion.div>
              )})}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Liqui Moly Section */}
      <section className="py-24 bg-bpm-dark-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-white/10 text-white border border-white/20 mb-6">
                {lubricantPartners[0].dealerBadge}
              </span>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight text-white mb-4">
                PREMIUM GERMAN LUBRICANTS
              </h2>
              <p className="text-lg text-bpm-text-secondary mb-8">
                We exclusively use Liqui Moly products for all oil services and fluid maintenance.
                Their German-engineered formulations meet or exceed OEM specifications for every
                European and exotic vehicle we service.
              </p>
              <h3 className="font-display text-xl text-white mb-4">Why Liqui Moly?</h3>
              <ul className="space-y-3 mb-8">
                {lubricantPartners[0].features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-bpm-text-secondary">
                    <Check size={18} className="text-bpm-gold flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mb-6">
                <h4 className="text-sm font-body font-semibold uppercase tracking-wider text-bpm-text-muted mb-3">
                  OEM Approvals
                </h4>
                <div className="flex flex-wrap gap-2">
                  {lubricantPartners[0].certifications.map((cert) => (
                    <span
                      key={cert}
                      className="inline-block px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-bpm-text-muted"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square bg-gradient-to-br from-blue-500/10 to-yellow-500/10 rounded-2xl flex items-center justify-center p-12">
                <Image
                  src={lubricantPartners[0].logo}
                  alt={lubricantPartners[0].name}
                  width={300}
                  height={300}
                  className="object-contain w-full"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Included Section */}
      <section className="py-24 bg-bpm-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <motion.div className="text-center mb-16" variants={fadeInUp}>
              <span className="inline-block text-xs font-body font-semibold tracking-[0.2em] uppercase text-bpm-red mb-4">
                Full Service
              </span>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight text-white mb-4">
                WHAT&apos;S INCLUDED
              </h2>
              <p className="text-lg text-bpm-text-secondary max-w-2xl mx-auto">
                Every wheel package includes professional installation and setup services.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <motion.div key={service.title} variants={fadeInUp}>
                    <div className="glass-card rounded-xl p-6 text-center h-full">
                      <div className="w-12 h-12 rounded-lg bg-bpm-red/10 border border-bpm-red/20 flex items-center justify-center mx-auto mb-4">
                        <Icon size={24} className="text-bpm-red" />
                      </div>
                      <h3 className="font-display text-lg text-white mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-bpm-text-secondary">
                        {service.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </>
  )
}
