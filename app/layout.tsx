import type { Metadata } from 'next'
import { Bebas_Neue, Outfit } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://bluegrassprecisionmotorwerks.com'),
  title: {
    default: 'Bluegrass Precision Motorwerks | European & Exotic Vehicle Service | Lexington, KY',
    template: '%s | Bluegrass Precision Motorwerks',
  },
  description:
    "Central Kentucky's premier European and exotic vehicle specialist. Ferrari, Lamborghini, McLaren, Porsche, Mercedes, BMW, Audi service with Leonardo Diagnostic capability in Lexington, KY.",
  keywords: [
    'exotic car service Lexington KY',
    'Ferrari repair Kentucky',
    'Lamborghini service Lexington',
    'McLaren maintenance',
    'Porsche mechanic Lexington',
    'European auto repair',
    'German car specialist',
    'luxury vehicle service',
    'Leonardo Diagnostic',
    'exotic car mechanic',
    'high-end auto repair',
    'Bluegrass Precision Motorwerks',
  ],
  authors: [{ name: 'Bluegrass Precision Motorwerks' }],
  creator: 'Bluegrass Precision Motorwerks',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bluegrassprecisionmotorwerks.com',
    siteName: 'Bluegrass Precision Motorwerks',
    title: 'Bluegrass Precision Motorwerks | European & Exotic Vehicle Service',
    description:
      "Central Kentucky's premier European and exotic vehicle specialist with Leonardo Diagnostic capability.",
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Bluegrass Precision Motorwerks',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bluegrass Precision Motorwerks | European & Exotic Vehicle Service',
    description:
      "Central Kentucky's premier European and exotic vehicle specialist.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add verification codes when available
    // google: 'your-google-verification-code',
  },
}

// JSON-LD Schema
const schemaData = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: 'Bluegrass Precision Motorwerks',
  image: 'https://bluegrassprecisionmotorwerks.com/logo.jpg',
  url: 'https://bluegrassprecisionmotorwerks.com',
  telephone: '+1-859-407-2226',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '182 Turner Commons Way, Suite 120',
    addressLocality: 'Lexington',
    addressRegion: 'KY',
    postalCode: '40508',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 38.0406,
    longitude: -84.5037,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '17:00',
  },
  priceRange: '$$$',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: '12',
  },
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 38.0406,
      longitude: -84.5037,
    },
    geoRadius: '50 mi',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Auto Repair Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Exotic Vehicle Service',
          description: 'Specialized service for Ferrari, Lamborghini, McLaren, and other exotic vehicles',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'European Vehicle Service',
          description: 'Expert service for Porsche, Mercedes-Benz, BMW, Audi, and Volkswagen',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Leonardo Diagnostics',
          description: 'Factory-level diagnostic services using Leonardo Diagnostic System',
        },
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="bg-bpm-dark text-white font-body antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
