'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { NAV_LINKS, CONTACT } from '@/lib/constants'
import Button from '@/components/ui/Button'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-bpm-dark/95 backdrop-blur-md border-glass-border py-3 shadow-lg'
            : 'bg-transparent border-transparent py-5'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <nav className="flex flex-col items-center">
            {/* Top Row: Phone | Logo | CTA */}
            <div className="w-full flex items-center justify-between lg:justify-center relative">
              {/* Phone - Left side on desktop */}
              <div className="hidden lg:flex items-center gap-2 absolute left-0">
                <a
                  href={CONTACT.phoneLink}
                  className="flex items-center gap-2 text-bpm-text-secondary hover:text-white transition-colors"
                >
                  <Phone size={16} />
                  <span className="font-body text-sm font-medium">{CONTACT.phone}</span>
                </a>
              </div>

              {/* Logo - Centered */}
              <Link href="/" className="flex items-center group">
                <Image
                  src="/images/logo.png"
                  alt="Bluegrass Precision Motorwerks"
                  width={280}
                  height={80}
                  className="h-16 w-auto"
                  priority
                />
              </Link>

              {/* CTA - Right side on desktop */}
              <div className="hidden lg:flex items-center absolute right-0">
                <Button href={CONTACT.bookingLink} external size="sm">
                  Schedule Service
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2 text-white absolute right-0"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Desktop Navigation - Centered below logo */}
            <div className="hidden lg:flex items-center gap-8 mt-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative font-body text-sm font-medium text-bpm-text-secondary hover:text-white transition-colors link-underline"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-bpm-dark border-l border-glass-border"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-col h-full pt-20 pb-8 px-6">
                <nav className="flex-1">
                  <ul className="space-y-2">
                    {NAV_LINKS.map((link, index) => (
                      <motion.li
                        key={link.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Link
                          href={link.href}
                          className="block py-3 text-2xl font-display tracking-tight text-white hover:text-bpm-red transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {link.name}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <div className="space-y-4 pt-8 border-t border-glass-border">
                  <a
                    href={CONTACT.phoneLink}
                    className="flex items-center gap-3 text-bpm-text-secondary hover:text-white transition-colors"
                  >
                    <Phone size={20} />
                    <span className="font-body text-lg">{CONTACT.phone}</span>
                  </a>
                  <Button href={CONTACT.bookingLink} external fullWidth>
                    Schedule Service
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
