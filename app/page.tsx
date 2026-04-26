import { UIProvider } from '@/components/ui/UIProvider'
import Nav from '@/components/ui/Nav'
import Hero from '@/components/sections/Hero'
import HowItWorks from '@/components/sections/HowItWorks'
import Properties from '@/components/sections/Properties'
import WhyMosaic from '@/components/sections/WhyMosaic'
import StatsBand from '@/components/sections/StatsBand'
import InvestorTypes from '@/components/sections/InvestorTypes'
import Roadmap from '@/components/sections/Roadmap'
import FAQ from '@/components/sections/FAQ'
import Footer from '@/components/sections/Footer'
import PropertyModal from '@/components/ui/PropertyModal'
import WaitlistModal from '@/components/ui/WaitlistModal'
import MobileMenu from '@/components/ui/MobileMenu'
import CookieBanner from '@/components/ui/CookieBanner'
import ScrollToTop from '@/components/ui/ScrollToTop'
import Toast from '@/components/ui/Toast'

export default function Home() {
  return (
    <UIProvider>
      <Nav />
      <Hero />
      <HowItWorks />
      <Properties />
      <WhyMosaic />
      <StatsBand />
      <InvestorTypes />
      <Roadmap />
      <FAQ />
      <Footer />

      {/* Global UI layer */}
      <PropertyModal />
      <WaitlistModal />
      <MobileMenu />
      <CookieBanner />
      <ScrollToTop />
      <Toast />
    </UIProvider>
  )
}
