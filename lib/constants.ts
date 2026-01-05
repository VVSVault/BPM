export const CONTACT = {
  phone: '(859) 407-2226',
  phoneLink: 'tel:8594072226',
  email: 'info@bpmotorwerks.com',
  emailLink: 'mailto:info@bpmotorwerks.com',
  address: {
    street: '182 Turner Commons Way, Suite 120',
    city: 'Lexington',
    state: 'KY',
    zip: '40508',
    full: '182 Turner Commons Way, Suite 120, Lexington, KY 40508',
  },
  hours: {
    weekday: '8:00 AM - 5:00 PM',
    weekend: 'Closed',
  },
  mapsLink: 'https://maps.google.com/?q=182+Turner+Commons+Way+Lexington+KY',
  bookingLink: 'https://booking.tekmetric.com/?shop=81864111-7b2b-4dea-85ba-8ad28f5f22a2',
}

export const NAV_LINKS = [
  { name: 'Services', href: '/services' },
  { name: 'Brands', href: '/brands' },
  { name: 'Performance', href: '/performance' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

export const BRANDS = [
  { name: 'Ferrari', slug: 'ferrari', logo: '/images/brands/ferrari.png', scale: 1 },
  { name: 'Lamborghini', slug: 'lamborghini', logo: '/images/brands/lamborghini.png', scale: 1 },
  { name: 'McLaren', slug: 'mclaren', logo: '/images/brands/mclaren.png', scale: 1 },
  { name: 'Aston Martin', slug: 'aston-martin', logo: '/images/brands/aston-martin.png', scale: 1 },
  { name: 'Bentley', slug: 'bentley', logo: '/images/brands/bentley.png', scale: 1.8 },
  { name: 'Rolls Royce', slug: 'rolls-royce', logo: '/images/brands/rolls-royce.png', scale: 1 },
  { name: 'Maserati', slug: 'maserati', logo: '/images/brands/maserati.png', scale: 1.3 },
  { name: 'Porsche', slug: 'porsche', logo: '/images/brands/porsche.png', scale: 1 },
  { name: 'Mercedes-Benz', slug: 'mercedes', logo: '/images/brands/mercedes.png', scale: 1 },
  { name: 'BMW', slug: 'bmw', logo: '/images/brands/bmw.png', scale: 1 },
  { name: 'Audi', slug: 'audi', logo: '/images/brands/audi.png', scale: 1 },
  { name: 'Volkswagen', slug: 'volkswagen', logo: '/images/brands/volkswagen.png', scale: 1 },
]

export const SERVICES = [
  {
    id: 'maintenance',
    title: 'Routine Maintenance',
    icon: 'Wrench',
    items: ['Oil Changes', 'Brake Service', 'Tire Service', 'Fluid Services'],
    description: 'Keep your vehicle performing at its peak with scheduled maintenance from certified technicians.',
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics & Repair',
    icon: 'Cpu',
    items: ['Engine Diagnostics', 'Electrical Systems', 'Transmission', 'A/C Service'],
    description: 'Factory-level diagnostic equipment for accurate troubleshooting and expert repairs.',
  },
  {
    id: 'performance',
    title: 'Performance & Tuning',
    icon: 'Gauge',
    items: ['ECU Remapping', 'Suspension Upgrades', 'Exhaust Systems', 'Race Prep'],
    description: 'Unlock your vehicle\'s full potential with performance modifications and tuning.',
  },
  {
    id: 'specialty',
    title: 'Specialty Services',
    icon: 'Star',
    items: ['Pre-Purchase Inspections', 'Storage Prep', 'Detailing Coordination', 'Track Day Support'],
    description: 'Specialized services for discerning owners who demand the best for their vehicles.',
  },
]

export const LEONARDO_BRANDS = [
  'Ferrari',
  'Maserati',
  'Lamborghini',
  'McLaren',
  'Porsche',
  'Aston Martin',
  'Audi',
  'Bentley',
  'Rolls Royce',
  'Volkswagen',
]

export const TRUST_ITEMS = [
  { icon: 'Star', text: '5-Star Rated', highlight: true },
  { icon: 'Shield', text: 'BBB Accredited' },
  { icon: 'Cpu', text: 'Dealer-Level Diagnostics' },
  { icon: 'Clock', text: 'Same-Day Service Available' },
]

export const TESTIMONIALS = [
  {
    id: 1,
    quote: 'Finally, a shop in Lexington that understands exotic cars. The team at BPM treated my Ferrari like it was their own.',
    author: 'Michael R.',
    vehicle: '2022 Ferrari F8 Tributo',
    rating: 5,
    source: 'Google',
  },
  {
    id: 2,
    quote: 'Professional, knowledgeable, and transparent. They diagnosed an issue that two other shops missed.',
    author: 'Sarah T.',
    vehicle: '2021 Porsche 911 GT3',
    rating: 5,
    source: 'Google',
  },
  {
    id: 3,
    quote: 'Outstanding service on my McLaren. No more driving to Louisville for dealer-level diagnostics.',
    author: 'David K.',
    vehicle: '2023 McLaren 720S',
    rating: 5,
    source: 'CARFAX',
  },
]
