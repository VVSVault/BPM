'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { CONTACT, NAV_LINKS, SERVICES } from '@/lib/constants'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-bpm-dark-secondary border-t border-glass-border">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/images/logo.png"
                alt="Bluegrass Precision Motorwerks"
                width={180}
                height={50}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-bpm-text-secondary text-sm leading-relaxed mb-6">
              Central Kentucky&apos;s premier European and exotic vehicle specialist.
              Factory-trained technicians with dealer-level diagnostic capabilities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg tracking-tight text-white mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-bpm-text-secondary hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={CONTACT.bookingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bpm-red hover:text-bpm-red-hover transition-colors text-sm font-medium"
                >
                  Schedule Service
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg tracking-tight text-white mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-bpm-text-secondary hover:text-white transition-colors text-sm"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg tracking-tight text-white mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={CONTACT.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-bpm-text-secondary hover:text-white transition-colors group"
                >
                  <MapPin size={18} className="flex-shrink-0 mt-0.5 text-bpm-gold" />
                  <span className="text-sm leading-relaxed">
                    {CONTACT.address.street}
                    <br />
                    {CONTACT.address.city}, {CONTACT.address.state} {CONTACT.address.zip}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.phoneLink}
                  className="flex items-center gap-3 text-bpm-text-secondary hover:text-white transition-colors"
                >
                  <Phone size={18} className="flex-shrink-0 text-bpm-gold" />
                  <span className="text-sm">{CONTACT.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.emailLink}
                  className="flex items-center gap-3 text-bpm-text-secondary hover:text-white transition-colors"
                >
                  <Mail size={18} className="flex-shrink-0 text-bpm-gold" />
                  <span className="text-sm">{CONTACT.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-bpm-text-secondary">
                <Clock size={18} className="flex-shrink-0 mt-0.5 text-bpm-gold" />
                <div className="text-sm">
                  <p>Mon - Fri: {CONTACT.hours.weekday}</p>
                  <p>Sat - Sun: {CONTACT.hours.weekend}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-glass-border">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-bpm-text-muted text-sm">
              &copy; {currentYear} Bluegrass Precision Motorwerks. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-bpm-text-muted hover:text-bpm-text-secondary transition-colors text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-bpm-text-muted hover:text-bpm-text-secondary transition-colors text-sm"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
