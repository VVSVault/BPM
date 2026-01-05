'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { fadeInUp, staggerContainer, viewportSettings } from '@/lib/animations'
import { BRANDS } from '@/lib/constants'
import SectionHeader from '@/components/ui/SectionHeader'
import CTASection from '@/components/sections/CTASection'

interface BrandCardProps {
  name: string
  slug: string
  logo: string
  scale: number
}

function BrandCard({ name, slug, logo, scale = 1 }: BrandCardProps) {
  return (
    <motion.div variants={fadeInUp}>
      <Link href={`/brands/${slug}`}>
        <motion.div
          className="relative aspect-[4/3] glass-card rounded-lg overflow-hidden group cursor-pointer flex flex-col"
          whileHover={{
            y: -8,
            borderColor: 'rgba(212, 175, 55, 0.5)',
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Brand logo area */}
          <div className="flex-1 flex items-center justify-center p-6 pb-2">
            <Image
              src={logo}
              alt={`${name} logo`}
              width={Math.round(140 * scale)}
              height={Math.round(100 * scale)}
              className="object-contain max-h-16 md:max-h-20 w-auto group-hover:scale-110 transition-transform duration-300"
              style={{ transform: `scale(${scale})` }}
            />
          </div>

          {/* View Services text at bottom */}
          <div className="pb-4 text-center">
            <p className="text-sm text-bpm-text-muted group-hover:text-bpm-gold transition-colors">
              View Services
            </p>
          </div>

          {/* Hover gradient overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-bpm-gold/10 to-transparent pointer-events-none" />
        </motion.div>
      </Link>
    </motion.div>
  )
}

export default function BrandsPage() {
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
              Brands We Service
            </motion.span>
            <motion.h1
              className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight text-white mb-6"
              variants={fadeInUp}
            >
              EXOTIC & EUROPEAN SPECIALISTS
            </motion.h1>
            <motion.p
              className="text-xl text-bpm-text-secondary leading-relaxed"
              variants={fadeInUp}
            >
              From legendary Italian marques to precision German engineering,
              we provide factory-level service for the world&apos;s finest automobiles.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* All Brands - 2 rows of 6 */}
      <section className="py-24 bg-bpm-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <motion.div className="mb-12" variants={fadeInUp}>
              <span className="inline-block text-xs font-body font-semibold tracking-[0.2em] uppercase text-bpm-gold mb-4">
                Our Expertise
              </span>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight text-white">
                THE WORLD&apos;S FINEST AUTOMOBILES
              </h2>
              <p className="mt-4 text-lg text-bpm-text-secondary max-w-2xl">
                With our Leonardo Diagnostic System, we&apos;re Central Kentucky&apos;s only shop
                capable of providing dealer-level diagnostics for these prestigious brands.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {BRANDS.map((brand) => (
                <BrandCard key={brand.slug} {...brand} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </>
  )
}
