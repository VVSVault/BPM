# Bluegrass Precision Motorwerks Website
## BPMv1.3.1 - Updated Build Documentation

**Build Date:** January 2025
**Version:** 1.3.1
**Framework:** Next.js 14 (App Router)
**Styling:** Tailwind CSS 3.4

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Pages](#pages)
5. [Components](#components)
6. [Design System](#design-system)
7. [Media Assets](#media-assets)
8. [Configuration](#configuration)
9. [Running the Project](#running-the-project)
10. [Deployment](#deployment)
11. [Future Enhancements](#future-enhancements)

---

## Project Overview

A premium, dark-themed website for Bluegrass Precision Motorwerks (BPM), Central Kentucky's premier European and exotic vehicle service center located in Lexington, KY.

**Business Information:**
- **Address:** 182 Turner Commons Way, Suite 120, Lexington, KY 40508
- **Phone:** (859) 407-2226
- **Hours:** Monday - Friday, 8:00 AM - 5:00 PM
- **Booking:** Tekmetric integration

**Key Differentiator:** Only shop in Central Kentucky with Leonardo Diagnostic Tool capability for exotic vehicles.

---

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14.2.35 | React framework with App Router |
| React | 18.3.1 | UI library |
| Tailwind CSS | 3.4.0 | Utility-first CSS |
| Framer Motion | 12.x | Animations |
| Lucide React | 0.562.0 | Icon library |
| TypeScript | 5.x | Type safety |

---

## Project Structure

```
bpm-website/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout (fonts, metadata, nav, footer)
│   ├── page.tsx                  # Homepage
│   ├── globals.css               # Global styles & CSS variables
│   ├── about/
│   │   └── page.tsx              # About page
│   ├── brands/
│   │   ├── page.tsx              # Brands listing page
│   │   └── [brand]/
│   │       └── page.tsx          # Dynamic brand pages (12 brands)
│   ├── contact/
│   │   └── page.tsx              # Contact page
│   ├── performance/
│   │   └── page.tsx              # Performance wheels & partners page
│   └── services/
│       └── page.tsx              # Services page
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx        # Header with mobile menu
│   │   └── Footer.tsx            # Site footer
│   ├── sections/
│   │   ├── Hero.tsx              # Homepage hero
│   │   ├── TrustBar.tsx          # Trust indicators bar
│   │   ├── BrandsGrid.tsx        # Brand cards grid
│   │   ├── LeonardoDiagnostic.tsx# Leonardo feature section
│   │   ├── ServicesOverview.tsx  # Services cards
│   │   ├── Testimonials.tsx      # Customer reviews
│   │   ├── AboutPreview.tsx      # About teaser (homepage)
│   │   ├── PartnersStrip.tsx     # Partner logos strip (homepage)
│   │   └── CTASection.tsx        # Call-to-action section
│   └── ui/
│       ├── Button.tsx            # Reusable button component
│       ├── Card.tsx              # Glass card component
│       ├── Badge.tsx             # Badge/tag component
│       └── SectionHeader.tsx     # Section title component
├── lib/
│   ├── constants.ts              # Business data, brands, services
│   ├── partners.ts               # Partner/dealer data (HRE, Vossen, etc.)
│   └── animations.ts             # Framer Motion variants
├── public/
│   ├── images/
│   │   ├── hero-bg.jpg           # Hero background
│   │   ├── logo.png              # Main logo
│   │   ├── logo-alt.png          # Alternate logo
│   │   ├── leonardo-1.jpg        # Leonardo diagnostic image
│   │   ├── leonardo-2.jpg        # Additional Leonardo image
│   │   ├── shop/                 # Facility photos (shop-1 through shop-4)
│   │   ├── team/                 # Team photos
│   │   ├── brands/               # Brand logos
│   │   ├── partners/             # Partner logos (HRE, Vossen, etc.)
│   │   └── vehicles/             # Vehicle photos (placeholder)
│   ├── og-image.jpg              # Social share image
│   └── favicon.png               # Site favicon
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
├── next.config.js                # Next.js configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies and scripts
```

---

## Pages

### Homepage (`/`)
- Hero section with background image
- Trust bar (5-star, BBB, diagnostics, same-day service)
- Brands grid (12 brands, 2 rows of 6)
- Leonardo Diagnostic feature section
- Services overview (4 service categories)
- About preview with team credentials
- Testimonials carousel
- Partners strip (HRE, Vossen, fifteen52, Liqui Moly)
- CTA section

### Services (`/services`)
- Hero section
- 4 detailed service sections:
  - Routine Maintenance
  - Diagnostics & Repair
  - Performance & Tuning
  - Specialty Services
- CTA section

### Brands (`/brands`)
- Hero section
- Unified brands grid (12 brands, 2 rows of 6)
- CTA section

### Performance (`/performance`)
- Hero section with authorized dealer badge
- Wheel dealers section:
  - HRE (premium featured card)
  - Vossen
  - fifteen52
- Liqui Moly partnership section
- Services included (fitment, mounting, balancing, alignment)
- CTA section

### Brand Detail (`/brands/[brand]`)
Dynamic pages for each brand:
- Ferrari, Lamborghini, McLaren, Aston Martin, Bentley, Rolls Royce, Maserati
- Porsche, Mercedes-Benz, BMW, Audi, Volkswagen

Each includes:
- Brand-specific hero
- Leonardo certification badge (where applicable)
- Services available for that brand
- CTA section

### About (`/about`)
- Hero section
- Team section (Joe Tutewiler, Kevin Adams, Jon Royalty)
- Our Story section with shop image
- Values section (Precision, Passion, Integrity)
- Facility section with interior photo
- CTA section

### Contact (`/contact`)
- Hero section
- Contact methods (phone, email, address)
- Business hours with current day indicator
- Map placeholder (links to Google Maps)
- What to expect section

---

## Components

### Layout Components

#### Navigation (`components/layout/Navigation.tsx`)
- Fixed header with scroll-triggered background
- **Centered logo** (larger size, h-16)
- **Centered navigation links** below logo
- Phone number on left side (desktop)
- Schedule Service CTA button on right side (desktop)
- Mobile hamburger menu with slide-out drawer

#### Footer (`components/layout/Footer.tsx`)
- 4-column layout (Brand, Quick Links, Services, Contact)
- Business hours
- Address with Google Maps link
- Phone and email links
- Copyright and legal links

### Section Components

| Component | Description |
|-----------|-------------|
| Hero | Full-screen hero with background image, title, CTAs |
| TrustBar | Horizontal bar with trust indicators |
| BrandsGrid | Unified grid of 12 brand cards with logos (2 rows of 6), supports per-brand scaling |
| LeonardoDiagnostic | Two-column feature section for Leonardo system |
| ServicesOverview | 4-card grid of service categories |
| Testimonials | Customer review cards |
| AboutPreview | Team preview with credentials |
| PartnersStrip | Compact partner logos strip with grayscale-to-color hover effect |
| CTASection | Full-width call-to-action with gradient background |

### UI Components

| Component | Props | Description |
|-----------|-------|-------------|
| Button | variant, size, href, icon, external | Reusable button/link |
| Card | hover, padding, animate | Glass-effect card container |
| Badge | variant, size | Small tag/label component |
| SectionHeader | label, title, subtitle, align | Consistent section headings |

---

## Design System

### Colors (CSS Variables)

```css
/* Backgrounds */
--bg-primary: #0a0a0f
--bg-secondary: #12121a
--bg-card: #1a1a24
--bg-elevated: #222230

/* Accents */
--accent-red: #c41e3a
--accent-gold: #d4af37

/* Text */
--text-primary: #ffffff
--text-secondary: #a0a0a8
--text-muted: #6b6b75

/* Glass Effects */
--glass-bg: rgba(255, 255, 255, 0.03)
--glass-border: rgba(255, 255, 255, 0.08)
```

### Tailwind Custom Classes

| Class | Usage |
|-------|-------|
| `bpm-dark` | Primary background (#0a0a0f) |
| `bpm-red` | Primary accent (#c41e3a) |
| `bpm-gold` | Luxury accent (#d4af37) |
| `glass-card` | Glass morphism effect |
| `text-gradient` | Silver gradient text |
| `text-gradient-gold` | Gold gradient text |
| `gradient-mesh` | Background mesh gradient |

### Typography

| Element | Font | Size |
|---------|------|------|
| Display/Headlines | Bebas Neue | clamp(2.5rem - 8rem) |
| Body | Outfit | 1rem - 1.125rem |
| Labels | Outfit | 0.75rem - 0.875rem, uppercase, tracked |

### Animations (Framer Motion)

| Variant | Effect |
|---------|--------|
| fadeInUp | Fade in with upward motion |
| fadeIn | Simple fade |
| staggerContainer | Stagger children animations |
| scaleIn | Scale up with fade |
| slideInLeft/Right | Slide from sides |
| cardHover | Card lift on hover |
| buttonHover | Button scale on hover |

---

## Media Assets

### Current Assets

| File | Location | Dimensions | Usage |
|------|----------|------------|-------|
| hero-bg.jpg | /images/ | Original | Hero background |
| logo.png | /images/ | 180x50 display | Nav & Footer logo |
| logo-alt.png | /images/ | - | Alternate logo |
| leonardo-1.jpg | /images/ | 4:3 aspect | Leonardo section |
| leonardo-2.jpg | /images/ | - | Additional Leonardo |
| shop-1.jpg | /images/shop/ | 4:3 aspect | About page |
| shop-2.jpg | /images/shop/ | 4:3 aspect | Facility section |
| shop-3.jpg | /images/shop/ | - | Available |
| shop-4.jpg | /images/shop/ | - | Available |
| joe-tutewiler.jpg | /images/team/ | Square | Team section |
| kevin-adams.jpg | /images/team/ | Square | Team section |
| jon-royalty.jpg | /images/team/ | Square | Team section |
| og-image.jpg | /public/ | 1200x630 | Social sharing |
| favicon.png | /public/ | - | Browser favicon |

### Brand Logos (v1.2)

| File | Location | Brand |
|------|----------|-------|
| ferrari.png | /images/brands/ | Ferrari |
| lamborghini.png | /images/brands/ | Lamborghini |
| mclaren.png | /images/brands/ | McLaren |
| aston-martin.png | /images/brands/ | Aston Martin |
| bentley.png | /images/brands/ | Bentley (scale: 1.8) |
| rolls-royce.png | /images/brands/ | Rolls Royce |
| maserati.png | /images/brands/ | Maserati (scale: 1.3) |
| porsche.png | /images/brands/ | Porsche |
| mercedes.png | /images/brands/ | Mercedes-Benz |
| bmw.png | /images/brands/ | BMW |
| audi.png | /images/brands/ | Audi |
| volkswagen.png | /images/brands/ | Volkswagen |

### Partner Logos (v1.3.1)

| File | Location | Partner | Scale |
|------|----------|---------|-------|
| hre.png | /images/partners/ | HRE Performance Wheels | 1.4 |
| vossen.png | /images/partners/ | Vossen Wheels | 0.75 |
| fifteen52.png | /images/partners/ | fifteen52 | 2.5 |
| liqui-moly.png | /images/partners/ | Liqui Moly | 1.0 |
| hre-wheels.jpg | /images/partners/ | HRE featured product image | - |

---

## Configuration

### Environment

No environment variables required for basic functionality.

### External Integrations

| Service | URL/ID |
|---------|--------|
| Tekmetric Booking | `https://booking.tekmetric.com/?shop=81864111-7b2b-4dea-85ba-8ad28f5f22a2` |
| Google Maps | Links to address |

### SEO

- Meta tags configured in `app/layout.tsx`
- JSON-LD schema for AutoRepair business type
- Open Graph and Twitter cards configured
- Metadata base URL: `https://bluegrassprecisionmotorwerks.com`

---

## Running the Project

### Development

```bash
cd bpm-website
npm install
npm run dev
```

Opens at: `http://localhost:3010`

### Production Build

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

---

## Deployment

### Recommended: Vercel

1. Push to GitHub repository
2. Connect repository to Vercel
3. Deploy (automatic builds on push)

### Build Output

Static pages are pre-rendered:
- `/` (Homepage)
- `/about`
- `/brands`
- `/contact`
- `/services`

Dynamic pages (server-rendered):
- `/brands/[brand]` (12 brand pages)

---

## Future Enhancements

### Phase 2 Considerations
- [x] Individual brand logo images (completed v1.1)
- [x] Service page images (completed v1.1)
- [ ] Gallery/portfolio section
- [ ] Blog/news section
- [ ] Online contact form
- [ ] Live chat integration
- [ ] Google Analytics integration
- [ ] Customer review aggregation

### Technical Improvements
- [ ] Image optimization (convert to WebP)
- [ ] Proper favicon.ico generation
- [ ] Privacy Policy page content
- [ ] Terms of Service page content
- [ ] 404 custom page
- [ ] Loading states/skeletons
- [ ] Form validation (contact form)

---

## Changelog

### v1.3.1 (January 2025)
- **Partner logo updates**: Replaced HRE, fifteen52, and Liqui Moly logos with higher quality versions
- **Partner logo scaling**: Added per-partner `scale` property for visual balance in PartnersStrip
- **PartnersStrip refinement**: Removed grayscale effect, full-color logos with opacity hover
- **HRE featured image**: Added `hre-wheels.jpg` product image for performance page HRE card
- **fifteen52 logo sizing**: Custom width-based sizing for fifteen52 in dealer cards section
- **Performance page spacing**: Increased hero section top padding (`pt-40`) for better navbar clearance

### v1.3 (January 2025)
- **Performance page**: New `/performance` page showcasing wheel dealers and Liqui Moly partnership
- **Partner data layer**: Created `partners.ts` with HRE, Vossen, fifteen52, and Liqui Moly data
- **PartnersStrip component**: Homepage partner logos strip with hover effects
- **Navigation update**: Added "Performance" link to main navigation
- **Partner logos**: Added HRE, Vossen, fifteen52, and Liqui Moly logos to `/images/partners/`

### v1.2 (January 2025)
- **Brand expansion**: Added BMW and Mercedes-Benz logos (now 12 total brands)
- **Unified brands grid**: Removed exotic/german separation, single unified grid
- **Grid layout**: Updated to 2 rows of 6 brands on desktop
- **Maserati scaling**: Added scale: 1.3 for better visual balance

### v1.1 (January 2025)
- **Navigation redesign**: Centered logo (larger), navigation links below, phone/CTA on sides
- **Brand logos**: Added 10 brand logos (Ferrari, Lamborghini, McLaren, Aston Martin, Bentley, Rolls Royce, Maserati, Porsche, Volkswagen, Audi)
- **Brand card scaling**: Per-brand scale property for logo size adjustment (e.g., Bentley at 1.8x)
- **Services page images**: Shop photos integrated into service sections
- **About preview image**: Shop photo added to homepage "Our Story" section
- **Leonardo image**: Adjusted to `object-bottom` positioning
- **Hero title**: Updated to "Bluegrass Precision Motorwerks"

### v1.0 (January 2025)
- Initial build
- Homepage with all sections
- Services page
- Brands page with dynamic brand routes
- About page with team section
- Contact page
- Responsive design (mobile-first)
- Framer Motion animations
- Glass morphism UI effects
- Tailwind CSS design system
- SEO optimization with JSON-LD schema
- Media integration (hero, logo, team, shop, Leonardo)

---

## Support

For updates or modifications to this website, refer to:
- Next.js Documentation: https://nextjs.org/docs
- Tailwind CSS Documentation: https://tailwindcss.com/docs
- Framer Motion Documentation: https://www.framer.com/motion/

---

*Documentation generated for BPMv1.3.1*
