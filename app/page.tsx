import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'
import BrandsGrid from '@/components/sections/BrandsGrid'
import LeonardoDiagnostic from '@/components/sections/LeonardoDiagnostic'
import ServicesOverview from '@/components/sections/ServicesOverview'
import Testimonials from '@/components/sections/Testimonials'
import AboutPreview from '@/components/sections/AboutPreview'
import PartnersStrip from '@/components/sections/PartnersStrip'
import CTASection from '@/components/sections/CTASection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <BrandsGrid />
      <LeonardoDiagnostic />
      <ServicesOverview />
      <AboutPreview />
      <Testimonials />
      <PartnersStrip />
      <CTASection />
    </>
  )
}
