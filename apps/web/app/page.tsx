import Navigation from '@/components/Navigation'
import HeroSection from '@/components/sections/HeroSection'
import ProblemSection from '@/components/sections/ProblemSection'
import PlatformSection from '@/components/sections/PlatformSection'
import CitiesProvidersSection from '@/components/sections/CitiesProvidersSection'
import ProductSection from '@/components/sections/ProductSection'
import FlowSection from '@/components/sections/FlowSection'
import PartnersSection from '@/components/sections/PartnersSection'
import WaitlistSection from '@/components/sections/WaitlistSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
      <ProblemSection />
      <PlatformSection />
      <CitiesProvidersSection />
      <ProductSection />
      <FlowSection />
      <PartnersSection />
      <WaitlistSection />
      <Footer />
    </main>
  )
}
