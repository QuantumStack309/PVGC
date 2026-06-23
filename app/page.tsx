import type { Metadata } from 'next'
import { HeroSection }         from '@/components/sections/HeroSection'
import { TrustSection }        from '@/components/sections/TrustSection'
import { CapabilitiesSection } from '@/components/sections/CapabilitiesSection'
import { ServicesSection }     from '@/components/sections/ServicesSection'
import { IndustriesSection }   from '@/components/sections/IndustriesSection'
import { StandardsSection }    from '@/components/sections/StandardsSection'
import { WhyPVGCSection }      from '@/components/sections/WhyPVGCSection'
import { CTASection }          from '@/components/sections/CTASection'

export const metadata: Metadata = {
  title: 'PVGC — Advanced Geotechnical Laboratory',
  description:
    'PVGC delivers precision geotechnical laboratory testing — triaxial, direct shear, hydraulic conductivity, rock testing, and more — all ASTM compliant. Trusted by engineering firms, mining companies, and infrastructure developers.',
}

export default function HomePage() {
  return (
    <>
      {/* 01 — Cinematic hero */}
      <HeroSection />

      {/* 02 — Trust & expertise introduction */}
      <TrustSection />

      {/* 03 — Testing capabilities accordion */}
      <CapabilitiesSection />

      {/* 04 — Interactive services showcase */}
      <ServicesSection />

      {/* 05 — Industries served */}
      <IndustriesSection />

      {/* 06 — Laboratory standards & precision */}
      <StandardsSection />

      {/* 07 — Why choose PVGC */}
      <WhyPVGCSection />

      {/* 08 — Premium CTA */}
      <CTASection />
    </>
  )
}
