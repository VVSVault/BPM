'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react'
import { fadeInUp, staggerContainer, viewportSettings } from '@/lib/animations'
import { CONTACT } from '@/lib/constants'
import Button from '@/components/ui/Button'

const contactMethods = [
  {
    icon: Phone,
    label: 'Phone',
    value: CONTACT.phone,
    href: CONTACT.phoneLink,
    description: 'Call us during business hours',
  },
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT.email,
    href: CONTACT.emailLink,
    description: 'Send us a message anytime',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: CONTACT.address.full,
    href: CONTACT.mapsLink,
    description: 'Visit our facility',
    external: true,
  },
]

const hours = [
  { day: 'Monday', hours: '8:00 AM - 5:00 PM' },
  { day: 'Tuesday', hours: '8:00 AM - 5:00 PM' },
  { day: 'Wednesday', hours: '8:00 AM - 5:00 PM' },
  { day: 'Thursday', hours: '8:00 AM - 5:00 PM' },
  { day: 'Friday', hours: '8:00 AM - 5:00 PM' },
  { day: 'Saturday', hours: 'Closed' },
  { day: 'Sunday', hours: 'Closed' },
]

export default function ContactPage() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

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
              Contact Us
            </motion.span>
            <motion.h1
              className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight text-white mb-6"
              variants={fadeInUp}
            >
              GET IN TOUCH
            </motion.h1>
            <motion.p
              className="text-xl text-bpm-text-secondary leading-relaxed"
              variants={fadeInUp}
            >
              Ready to experience the difference? Schedule your service online or reach out
              to discuss your vehicle&apos;s needs.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-24 bg-bpm-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Methods */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
            >
              <motion.h2
                className="font-display text-3xl md:text-4xl tracking-tight text-white mb-8"
                variants={fadeInUp}
              >
                CONTACT INFORMATION
              </motion.h2>

              <div className="space-y-6">
                {contactMethods.map((method) => (
                  <motion.a
                    key={method.label}
                    href={method.href}
                    target={method.external ? '_blank' : undefined}
                    rel={method.external ? 'noopener noreferrer' : undefined}
                    className="glass-card rounded-lg p-6 flex items-start gap-4 group hover:border-bpm-red/50 transition-colors block"
                    variants={fadeInUp}
                  >
                    <div className="w-12 h-12 rounded-lg bg-bpm-red/10 border border-bpm-red/20 flex items-center justify-center flex-shrink-0 group-hover:bg-bpm-red/20 transition-colors">
                      <method.icon size={24} className="text-bpm-red" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-body font-semibold tracking-wider uppercase text-bpm-text-muted">
                          {method.label}
                        </span>
                        {method.external && (
                          <ExternalLink size={12} className="text-bpm-text-muted" />
                        )}
                      </div>
                      <p className="text-lg text-white mt-1 group-hover:text-bpm-red transition-colors">
                        {method.value}
                      </p>
                      <p className="text-sm text-bpm-text-secondary mt-1">
                        {method.description}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <motion.div className="mt-8" variants={fadeInUp}>
                <Button href={CONTACT.bookingLink} external size="lg" fullWidth>
                  Schedule Service Online
                </Button>
              </motion.div>
            </motion.div>

            {/* Hours */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
            >
              <motion.h2
                className="font-display text-3xl md:text-4xl tracking-tight text-white mb-8"
                variants={fadeInUp}
              >
                BUSINESS HOURS
              </motion.h2>

              <motion.div className="glass-card rounded-lg p-6" variants={fadeInUp}>
                <div className="flex items-center gap-3 mb-6 pb-6 border-b border-glass-border">
                  <Clock size={24} className="text-bpm-gold" />
                  <div>
                    <p className="text-sm text-bpm-text-muted">Current Status</p>
                    <p className="text-lg text-white font-medium">
                      {today !== 'Saturday' && today !== 'Sunday'
                        ? 'Open Today'
                        : 'Closed - Opens Monday'}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {hours.map((item) => (
                    <div
                      key={item.day}
                      className={`flex justify-between items-center py-2 ${
                        item.day === today
                          ? 'text-white font-medium'
                          : 'text-bpm-text-secondary'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {item.day === today && (
                          <span className="w-2 h-2 rounded-full bg-bpm-gold" />
                        )}
                        {item.day}
                      </span>
                      <span
                        className={
                          item.hours === 'Closed' ? 'text-bpm-text-muted' : ''
                        }
                      >
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Map placeholder */}
              <motion.div className="mt-6" variants={fadeInUp}>
                <a
                  href={CONTACT.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div className="relative aspect-video rounded-lg overflow-hidden glass-card group">
                    <div className="absolute inset-0 bg-gradient-to-br from-bpm-card to-bpm-elevated flex items-center justify-center">
                      <div className="text-center p-8">
                        <MapPin
                          size={48}
                          className="mx-auto mb-4 text-bpm-red opacity-50 group-hover:opacity-100 transition-opacity"
                        />
                        <p className="text-white font-medium group-hover:text-bpm-red transition-colors">
                          View on Google Maps
                        </p>
                        <p className="text-bpm-text-muted text-sm mt-2">
                          182 Turner Commons Way, Suite 120
                          <br />
                          Lexington, KY 40508
                        </p>
                      </div>
                    </div>
                  </div>
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-24 bg-bpm-dark-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <motion.h2
              className="font-display text-3xl md:text-4xl tracking-tight text-white mb-6"
              variants={fadeInUp}
            >
              WHAT TO EXPECT
            </motion.h2>

            <motion.div
              className="text-lg text-bpm-text-secondary leading-relaxed space-y-4"
              variants={fadeInUp}
            >
              <p>
                When you contact BPM, you&apos;ll speak directly with our team—not a call center.
                We&apos;ll discuss your vehicle&apos;s needs, answer any questions, and schedule
                a time that works for you.
              </p>
              <p>
                For service appointments, we recommend booking online through our Tekmetric
                scheduling system for the fastest response. For general inquiries or to
                discuss complex service needs, give us a call.
              </p>
              <p>
                We look forward to earning your trust and keeping your vehicle performing
                at its best.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
