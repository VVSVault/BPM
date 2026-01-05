'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { fadeInUp, staggerContainer, viewportSettings } from '@/lib/animations'
import { TESTIMONIALS } from '@/lib/constants'
import SectionHeader from '@/components/ui/SectionHeader'

interface TestimonialCardProps {
  quote: string
  author: string
  vehicle: string
  rating: number
  source: string
}

function TestimonialCard({ quote, author, vehicle, rating, source }: TestimonialCardProps) {
  return (
    <motion.div variants={fadeInUp}>
      <div className="h-full glass-card rounded-lg p-6 md:p-8 relative">
        {/* Quote icon */}
        <Quote
          size={48}
          className="absolute top-6 right-6 text-bpm-red/10"
          strokeWidth={1}
        />

        {/* Stars */}
        <div className="flex gap-1 mb-4">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} size={16} className="fill-bpm-gold text-bpm-gold" />
          ))}
        </div>

        {/* Quote */}
        <blockquote className="text-white text-lg leading-relaxed mb-6 relative z-10">
          &ldquo;{quote}&rdquo;
        </blockquote>

        {/* Author info */}
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-white">{author}</p>
            <p className="text-sm text-bpm-text-muted">{vehicle}</p>
          </div>

          {/* Source badge */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium tracking-wider uppercase text-bpm-text-muted px-2 py-1 bg-glass-bg rounded border border-glass-border">
              {source}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-24 bg-bpm-dark-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader
          label="Testimonials"
          title="WHAT OUR CLIENTS SAY"
          subtitle="Don't just take our word for it. Here's what exotic and European vehicle owners across Central Kentucky are saying about BPM."
        />

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </motion.div>

        {/* View all reviews link */}
        <motion.div
          className="text-center mt-12"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          <a
            href="https://www.google.com/search?q=bluegrass+precision+motorwerks+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-bpm-text-secondary hover:text-white transition-colors link-underline"
          >
            <span className="text-sm font-medium">View All Reviews on Google</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
