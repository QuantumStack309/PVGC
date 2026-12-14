import type { Metadata } from 'next'
import { HeroSection }         from '@/components/sections/HeroSection'
import { HowItWorksSection }   from '@/components/sections/HowItWorksSection'
import { TwoSidesSection }     from '@/components/sections/TwoSidesSection'
import { TrustSection }        from '@/components/sections/TrustSection'
import { CapabilitiesSection } from '@/components/sections/CapabilitiesSection'
import { ServicesSection }     from '@/components/sections/ServicesSection'
import { IndustriesSection }   from '@/components/sections/IndustriesSection'
import { StandardsSection }    from '@/components/sections/StandardsSection'
import { WhyPVGCSection }      from '@/components/sections/WhyPVGCSection'
import { CTASection }          from '@/components/sections/CTASection'

export const metadata: Metadata = {
  title: 'PVGC | Find Geotechnical Labs for Mine Sites Worldwide',
  description:
    'PVGC matches mining companies and mine sites to accredited geotechnical labs globally — faster, simpler, with guaranteed quality. Post a project or register your laboratory.',
}

export default function HomePage() {
  return (
    <>
      {/* 01 — Cinematic hero (marketplace framing + network stats) */}
      <HeroSection />

      {/* 02 — How It Works: Post / Match / Get Tested */}
      <HowItWorksSection />

      {/* 03 — Two Sides, One Network */}
      <TwoSidesSection />

      {/* 04 — Trust & expertise introduction */}
      <TrustSection />

      {/* 05 — Testing capabilities accordion */}
      <CapabilitiesSection />

      {/* 06 — Interactive services showcase */}
      <ServicesSection />

      {/* 07 — Industries served */}
      <IndustriesSection />

      {/* 08 — Laboratory standards & precision */}
      <StandardsSection />

      {/* 09 — Why choose PVGC */}
      <WhyPVGCSection />

      {/* 10 — Premium CTA */}
      <CTASection />
    </>
  )
}
