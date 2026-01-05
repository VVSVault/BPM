'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Award, Wrench, Users, Target, Heart, Shield } from 'lucide-react'
import { fadeInUp, staggerContainer, viewportSettings } from '@/lib/animations'
import CTASection from '@/components/sections/CTASection'

const values = [
  {
    icon: Target,
    title: 'Precision',
    description: 'Every service performed with meticulous attention to detail and factory specifications.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'We\'re enthusiasts first. Your vehicle is cared for by people who truly love what they do.',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Transparent pricing, honest assessments, and recommendations you can trust.',
  },
]

const credentials = [
  { icon: Award, label: 'UTI Graduates', description: 'Universal Technical Institute certified' },
  { icon: Wrench, label: 'Racing Background', description: 'Professional motorsport experience' },
  { icon: Users, label: 'Founded 2024', description: 'Fresh perspective, proven expertise' },
]

const team = [
  {
    name: 'Joe Tutewiler',
    role: 'Co-Founder',
    image: '/images/team/joe-tutewiler.jpg',
  },
  {
    name: 'Kevin Adams',
    role: 'Co-Founder',
    image: '/images/team/kevin-adams.jpg',
  },
  {
    name: 'Jon Royalty',
    role: 'Technician',
    image: '/images/team/jon-royalty.jpg',
  },
]

export default function AboutPage() {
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
              Our Story
            </motion.span>
            <motion.h1
              className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight text-white mb-6"
              variants={fadeInUp}
            >
              FOUNDED BY ENTHUSIASTS,
              <br />
              <span className="text-gradient">FOR ENTHUSIASTS</span>
            </motion.h1>
            <motion.p
              className="text-xl text-bpm-text-secondary leading-relaxed"
              variants={fadeInUp}
            >
              Bluegrass Precision Motorwerks was born from a passion for exceptional automobiles
              and a commitment to bringing world-class service to Central Kentucky.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-bpm-dark-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <motion.div className="text-center mb-16" variants={fadeInUp}>
              <span className="inline-block text-xs font-body font-semibold tracking-[0.2em] uppercase text-bpm-red mb-4">
                The Team
              </span>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight text-white mb-4">
                MEET THE EXPERTS
              </h2>
              <p className="text-lg text-bpm-text-secondary max-w-2xl mx-auto">
                Our team combines factory-level training with real-world racing experience
                to deliver exceptional service for your exotic and European vehicle.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {team.map((member) => (
                <motion.div
                  key={member.name}
                  className="glass-card rounded-lg overflow-hidden"
                  variants={fadeInUp}
                >
                  <div className="relative aspect-square">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="font-display text-2xl text-white mb-1">{member.name}</h3>
                    <p className="text-bpm-gold text-sm font-medium">{member.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-bpm-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            {/* Content */}
            <motion.div variants={fadeInUp}>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight text-white mb-6">
                OUR STORY
              </h2>

              <div className="space-y-6 text-lg text-bpm-text-secondary leading-relaxed">
                <p>
                  <strong className="text-white">Joe Tutewiler</strong> and{' '}
                  <strong className="text-white">Kevin Adams</strong> founded Bluegrass Precision
                  Motorwerks in 2024 with a clear mission: to bring dealer-level exotic vehicle
                  service to Lexington and Central Kentucky.
                </p>

                <p>
                  Both graduated from the Universal Technical Institute (UTI), where they received
                  factory-level training on European and exotic vehicles. Their backgrounds
                  include professional racing, giving them hands-on experience with high-performance
                  machines in the most demanding environments.
                </p>

                <p>
                  Before BPM, exotic vehicle owners in the region had to travel 2+ hours to
                  Louisville, Nashville, or Columbus for specialized service. Joe and Kevin
                  saw an opportunity to change that.
                </p>

                <p>
                  Today, BPM is Central Kentucky&apos;s only shop with Leonardo Diagnostic Tool
                  capability, bringing world-class service directly to the Bluegrass.
                </p>
              </div>

              {/* Credentials */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {credentials.map((cred) => (
                  <div key={cred.label} className="text-center">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-bpm-card border border-glass-border flex items-center justify-center">
                      <cred.icon size={20} className="text-bpm-gold" />
                    </div>
                    <p className="font-display text-sm text-white">{cred.label}</p>
                    <p className="text-xs text-bpm-text-muted">{cred.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Shop Image */}
            <motion.div variants={fadeInUp}>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden glass-card">
                <Image
                  src="/images/shop/shop-1.jpg"
                  alt="Bluegrass Precision Motorwerks Shop"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-bpm-dark-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <motion.div className="text-center mb-16" variants={fadeInUp}>
              <span className="inline-block text-xs font-body font-semibold tracking-[0.2em] uppercase text-bpm-red mb-4">
                What Drives Us
              </span>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight text-white mb-4">
                OUR VALUES
              </h2>
              <p className="text-lg text-bpm-text-secondary max-w-2xl mx-auto">
                Every decision we make is guided by our commitment to precision, passion, and integrity.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value) => (
                <motion.div
                  key={value.title}
                  className="glass-card rounded-lg p-8 text-center"
                  variants={fadeInUp}
                >
                  <div className="w-16 h-16 mx-auto mb-6 rounded-lg bg-bpm-red/10 border border-bpm-red/20 flex items-center justify-center">
                    <value.icon size={32} className="text-bpm-red" />
                  </div>
                  <h3 className="font-display text-2xl text-white mb-4">{value.title}</h3>
                  <p className="text-bpm-text-secondary">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Facility Section */}
      <section className="py-24 bg-bpm-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            {/* Facility Image */}
            <motion.div variants={fadeInUp}>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden glass-card">
                <Image
                  src="/images/shop/shop-2.jpg"
                  alt="BPM Facility Interior"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div variants={fadeInUp}>
              <span className="inline-block text-xs font-body font-semibold tracking-[0.2em] uppercase text-bpm-red mb-4">
                Our Facility
              </span>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight text-white mb-6">
                STATE-OF-THE-ART SHOP
              </h2>

              <div className="space-y-4 text-lg text-bpm-text-secondary leading-relaxed">
                <p>
                  Our facility at Turner Commons in Lexington is equipped with the latest
                  diagnostic tools and equipment, including the Leonardo Diagnostic System.
                </p>
                <p>
                  We maintain a clean, climate-controlled environment suitable for the most
                  prestigious vehicles. Every bay is equipped for comprehensive service,
                  from routine maintenance to complex repairs.
                </p>
                <p>
                  Your vehicle is treated with the utmost care from the moment it enters
                  our facility until it&apos;s returned to you.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </>
  )
}
