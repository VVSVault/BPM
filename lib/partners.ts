export type PartnerType = 'wheel-dealer' | 'lubricant-partner'
export type PartnerTier = 'premium' | 'standard'

export interface Partner {
  id: string
  name: string
  shortName: string
  slug: string
  logo: string
  type: PartnerType
  tier: PartnerTier
  tagline: string
  description: string
  features: string[]
  website: string
  dealerBadge: string
  scale?: number
}

export interface WheelBrand extends Partner {
  type: 'wheel-dealer'
  priceRange: string
  wheelTypes: string[]
}

export interface LubricantPartner extends Partner {
  type: 'lubricant-partner'
  productCategories: string[]
  certifications: string[]
}

export const wheelDealers: WheelBrand[] = [
  {
    id: 'hre',
    name: 'HRE Performance Wheels',
    shortName: 'HRE',
    slug: 'hre',
    logo: '/images/partners/hre.png',
    type: 'wheel-dealer',
    tier: 'premium',
    tagline: "The World's Best Custom Forged Wheels",
    description:
      'HRE Performance Wheels designs, engineers, and manufactures premium forged wheels in their San Diego, California facility. Each set is built-to-order with customizable offsets, widths, and finishes.',
    features: [
      'Built-to-order customization',
      'Forged monoblock & multi-piece options',
      'TÜV-certified manufacturing',
      '40+ years of motorsport heritage',
    ],
    website: 'https://hrewheels.com',
    dealerBadge: 'Authorized Dealer',
    scale: 1.4,
    priceRange: '$5,000 - $30,000+',
    wheelTypes: ['Forged Monoblock', 'Forged 3-Piece', 'FlowForm'],
  },
  {
    id: 'vossen',
    name: 'Vossen Wheels',
    shortName: 'Vossen',
    slug: 'vossen',
    logo: '/images/partners/vossen.png',
    type: 'wheel-dealer',
    tier: 'standard',
    tagline: 'Engineered Art',
    description:
      'Vossen Wheels is a Miami-based manufacturer of luxury and performance wheels. Their TÜV-verified forged factory produces wheels that blend engineering excellence with artistic design.',
    features: [
      'Miami-designed, precision-manufactured',
      'Hybrid Forged technology',
      'Over 10,000 vehicle fitments',
      '5-year structural warranty',
    ],
    website: 'https://vossenwheels.com',
    dealerBadge: 'Authorized Dealer',
    scale: 0.75,
    priceRange: '$2,500 - $15,000+',
    wheelTypes: ['Vossen Forged', 'Hybrid Forged HF Series', 'CV Series'],
  },
  {
    id: 'fifteen52',
    name: 'fifteen52',
    shortName: 'fifteen52',
    slug: 'fifteen52',
    logo: '/images/partners/fifteen52.png',
    type: 'wheel-dealer',
    tier: 'standard',
    tagline: 'Motorsport Heritage',
    description:
      'fifteen52 creates premium monoblock wheels with a motorsport-influenced design aesthetic. From performance road wheels to off-road applications, every design reflects their racing DNA.',
    features: [
      'Motorsport-inspired design',
      'One-piece cast alloy construction',
      'Performance & off-road options',
      'Rally & track heritage',
    ],
    website: 'https://fifteen52.com',
    dealerBadge: 'Authorized Dealer',
    scale: 2.5,
    priceRange: '$1,200 - $4,000+',
    wheelTypes: ['Monoblock Performance', 'Tarmac Series', 'Traverse Series'],
  },
]

export const lubricantPartners: LubricantPartner[] = [
  {
    id: 'liqui-moly',
    name: 'Liqui Moly',
    shortName: 'Liqui Moly',
    slug: 'liqui-moly',
    logo: '/images/partners/liqui-moly.png',
    type: 'lubricant-partner',
    tier: 'standard',
    tagline: 'German Engineering for Your Engine',
    description:
      'Liqui Moly is a globally renowned German manufacturer of premium motor oils, additives, and car care products. Their dedication to quality has earned them recognition as the preferred choice for European vehicle maintenance.',
    features: [
      'Made in Germany',
      'OEM-approved formulations',
      'Comprehensive additive range',
      'European vehicle specialists',
    ],
    website: 'https://liqui-moly.com',
    dealerBadge: 'Certified Workshop Partner',
    scale: 1,
    productCategories: [
      'Motor Oils',
      'Transmission Fluids',
      'Engine Additives',
      'Fuel System Cleaners',
    ],
    certifications: ['BMW Longlife', 'Mercedes-Benz', 'Porsche A40', 'VW 504/507'],
  },
]

export const allPartners: Partner[] = [...wheelDealers, ...lubricantPartners]

export const getPartnerById = (id: string): Partner | undefined =>
  allPartners.find((p) => p.id === id)
