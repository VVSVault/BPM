'use client'

import { motion } from 'framer-motion'
import { notFound } from 'next/navigation'
import { Check, ArrowRight, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { fadeInUp, staggerContainer, viewportSettings } from '@/lib/animations'
import { BRANDS, SERVICES, CONTACT, LEONARDO_BRANDS } from '@/lib/constants'
import Button from '@/components/ui/Button'
import CTASection from '@/components/sections/CTASection'

const brandDescriptions: Record<string, { tagline: string; description: string }> = {
  ferrari: {
    tagline: 'The Prancing Horse',
    description: 'Ferrari represents the pinnacle of Italian automotive engineering and passion. Our technicians are trained to service these legendary machines with the precision and respect they deserve.',
  },
  lamborghini: {
    tagline: 'Expect the Unexpected',
    description: 'Lamborghini\'s bold design and uncompromising performance demand specialized expertise. We provide comprehensive service for all Lamborghini models.',
  },
  mclaren: {
    tagline: 'Fearlessly Forward',
    description: 'McLaren\'s Formula 1 heritage requires meticulous attention to detail. Our Leonardo Diagnostic System ensures factory-level service for your McLaren.',
  },
  'aston-martin': {
    tagline: 'Power, Beauty, and Soul',
    description: 'Aston Martin combines British elegance with exhilarating performance. We maintain these grand tourers to the highest standards.',
  },
  bentley: {
    tagline: 'Extraordinary Journeys',
    description: 'Bentley\'s handcrafted luxury demands equally refined service. Our team understands the unique requirements of these prestigious vehicles.',
  },
  'rolls-royce': {
    tagline: 'The Best Car in the World',
    description: 'Rolls-Royce represents the ultimate in automotive luxury. We provide discreet, white-glove service befitting these exceptional automobiles.',
  },
  maserati: {
    tagline: 'The Absolute Opposite of Ordinary',
    description: 'Maserati\'s Italian racing heritage and luxury combine in these distinctive vehicles. Our expertise ensures your Maserati performs at its best.',
  },
  porsche: {
    tagline: 'There Is No Substitute',
    description: 'From 911s to Cayennes, Porsche engineering is legendary. We provide comprehensive service for all Porsche models, from daily drivers to track machines.',
  },
  audi: {
    tagline: 'Vorsprung durch Technik',
    description: 'Audi\'s quattro heritage and progressive technology define the brand. Our team provides expert service for all Audi models.',
  },
  volkswagen: {
    tagline: 'Das Auto',
    description: 'Volkswagen\'s engineering excellence extends from GTIs to luxury sedans. We provide dealer-level service for the complete VW lineup.',
  },
}

export default function BrandPage({ params }: { params: { brand: string } }) {
  const brand = BRANDS.find((b) => b.slug === params.brand)

  if (!brand) {
    notFound()
  }

  const brandInfo = brandDescriptions[params.brand] || {
    tagline: 'Excellence in Every Detail',
    description: 'We provide comprehensive service for your vehicle with the same level of care and expertise we bring to every brand we service.',
  }

  const hasLeonardo = LEONARDO_BRANDS.some(
    (lb) => lb.toLowerCase() === brand.name.toLowerCase()
  )

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-bpm-dark relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-50" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/brands"
              className="inline-flex items-center gap-2 text-bpm-text-secondary hover:text-white transition-colors mb-8"
            >
              <ArrowLeft size={18} />
              <span>All Brands</span>
            </Link>
          </motion.div>

          <motion.div
            className="max-w-3xl"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight text-white mb-4"
              variants={fadeInUp}
            >
              {brand.name.toUpperCase()}
            </motion.h1>

            <motion.p
              className="font-display text-2xl tracking-wider mb-6 text-bpm-gold"
              variants={fadeInUp}
            >
              {brandInfo.tagline}
            </motion.p>

            <motion.p
              className="text-xl text-bpm-text-secondary leading-relaxed"
              variants={fadeInUp}
            >
              {brandInfo.description}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Leonardo Badge (if applicable) */}
      {hasLeonardo && (
        <section className="py-8 bg-bpm-dark-secondary border-y border-glass-border">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              className="flex items-center justify-center gap-4 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-12 h-12 rounded-lg bg-bpm-red/10 border border-bpm-red/20 flex items-center justify-center">
                <Check size={24} className="text-bpm-red" />
              </div>
              <div className="text-left">
                <p className="font-display text-lg text-white">Leonardo Diagnostic Certified</p>
                <p className="text-sm text-bpm-text-secondary">
                  Factory-level diagnostics available for {brand.name}
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Services for this brand */}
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
                {brand.name} Services
              </span>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight text-white mb-4">
                COMPREHENSIVE {brand.name.toUpperCase()} CARE
              </h2>
              <p className="text-lg text-bpm-text-secondary max-w-2xl mx-auto">
                From routine maintenance to complex repairs, we provide complete service
                for your {brand.name}.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map((service) => (
                <motion.div
                  key={service.id}
                  className="glass-card rounded-lg p-6"
                  variants={fadeInUp}
                >
                  <h3 className="font-display text-xl text-white mb-4">
                    {service.title}
                  </h3>
                  <ul className="space-y-2">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-bpm-text-secondary text-sm"
                      >
                        <Check size={14} className="text-bpm-gold flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            <motion.div className="text-center mt-12" variants={fadeInUp}>
              <Button
                href={CONTACT.bookingLink}
                external
                size="lg"
                icon={<ArrowRight size={18} />}
              >
                Schedule {brand.name} Service
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </>
  )
}
