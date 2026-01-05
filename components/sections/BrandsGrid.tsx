'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { fadeInUp, staggerContainer, viewportSettings } from '@/lib/animations'
import { BRANDS } from '@/lib/constants'
import SectionHeader from '@/components/ui/SectionHeader'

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
          className="relative aspect-[16/9] glass-card rounded-lg overflow-hidden group cursor-pointer"
          whileHover={{
            y: -8,
            borderColor: 'rgba(212, 175, 55, 0.5)',
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Brand logo */}
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={logo}
                alt={`${name} logo`}
                width={Math.round(120 * scale)}
                height={Math.round(80 * scale)}
                className="object-contain max-h-16 md:max-h-20 w-auto group-hover:scale-110 transition-transform duration-300"
                style={{ transform: `scale(${scale})` }}
              />
            </div>
          </div>

          {/* Brand name on hover */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="font-display text-sm tracking-tight text-bpm-gold">
              {name.toUpperCase()}
            </span>
          </div>

          {/* Hover gradient overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-t from-bpm-gold/10 to-transparent" />
        </motion.div>
      </Link>
    </motion.div>
  )
}

export default function BrandsGrid() {
  return (
    <section className="py-24 bg-bpm-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          label="Brands We Service"
          title="EXOTIC & EUROPEAN SPECIALISTS"
          subtitle="From legendary Italian marques to precision German engineering, we provide factory-level service for the world's finest automobiles."
        />

        {/* All Brands - 2 rows of 6 */}
        <motion.div
          className="mt-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {BRANDS.map((brand) => (
              <BrandCard key={brand.slug} {...brand} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
