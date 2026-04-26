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

export default function Home() {
  return (
    <>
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
    </>
  )
}
