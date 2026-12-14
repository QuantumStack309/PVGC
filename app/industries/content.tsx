'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ease, viewportProps, staggerContainer, fadeUp } from '@/lib/animations'
import { INDUSTRIES, SERVICE_CATEGORIES } from '@/lib/constants'
import { KPIStrip, type KPIItem } from '@/components/sections/KPIStrip'
import { CapabilityFinder } from '@/components/sections/CapabilityFinder'

const industriesKPIs: KPIItem[] = [
  { end: INDUSTRIES.length, label: 'Industries Served', sub: 'Across every major sector' },
  { end: SERVICE_CATEGORIES.length, label: 'Test Categories Applied', sub: 'Matched to your sector' },
  { end: 15, suffix: '+', label: 'Years Combined Expertise', sub: 'Senior professionals' },
  { end: 24, suffix: 'hr', label: 'Proposal Turnaround', sub: 'On business days' },
]

// ─── Industry-specific service highlights ─────────────────────────────────────

const industryDetails: Record<string, { tests: string[]; applications: string[] }> = {
  mining: {
    tests: [
      'Cyclic & Monotonic Triaxial',
      'Critical State Line Determination',
      'Direct Simple Shear (DSS)',
      'Large-Scale Direct Shear',
      'Grain Size Analysis & Atterberg Limits',
    ],
    applications: [
      'Tailings Storage Facility (TSF) design',
      'Dam safety reviews & independent assessments',
      'Seismic liquefaction potential evaluation',
      'Mine closure stability analysis',
      'Geotechnical risk characterization',
    ],
  },
  infrastructure: {
    tests: [
      '1-D Consolidation',
      'Triaxial Shear (CU, CD, UU)',
      'Standard & Modified Proctor',
      'Splitting Tensile & UCS (Rock)',
      'Resonant Column',
    ],
    applications: [
      'Bridge and highway foundation design',
      'Embankment settlement prediction',
      'Slope stability investigation',
      'Pavement subgrade characterization',
      'Seismic ground response analysis',
    ],
  },
  environmental: {
    tests: [
      'Flexible Wall Permeameter',
      'SWCC Determination (ASTM D6836)',
      'Pinhole Test (ASTM D4647)',
      'Continuing Erosion Filter (CEF)',
      'Hydraulic Conductivity of Unsaturated Soils',
    ],
    applications: [
      'Contaminant barrier design',
      'Seepage and drainage analysis',
      'Remediation cap design',
      'Landfill liner performance',
      'Environmental impact assessment support',
    ],
  },
  construction: {
    tests: [
      'Standard & Modified Proctor',
      'California Bearing Ratio (CBR)',
      'Moisture-Density Relationships',
      'Unconfined Compressive Strength',
      'Index Testing (Gradation, Atterberg)',
    ],
    applications: [
      'Compaction specification development',
      'Bearing capacity evaluation',
      'Material classification and acceptance',
      'Quality control for fills and subgrades',
      'Foundation soil characterization',
    ],
  },
  government: {
    tests: [
      'Full ASTM-compliant testing programs',
      'Large-Scale Direct Shear',
      'Filter Testing (CEF, Sandcastle)',
      'Triaxial & Consolidation',
      'Independent Verification Testing',
    ],
    applications: [
      'Dam safety compliance reviews',
      'Public infrastructure risk assessment',
      'Regulatory submission support',
      'Forensic investigation testing',
      'National standards compliance verification',
    ],
  },
  energy: {
    tests: [
      'Triaxial Compressive Strength (Rock)',
      'Direct Shear of Discontinuities',
      'Point Load Index Test',
      'Consolidation & Settlement',
      'Seismic Liquefaction Testing',
    ],
    applications: [
      'Pipeline corridor geotechnical assessment',
      'Hydropower dam design support',
      'Wind farm foundation characterization',
      'Oil sands tailings management',
      'Renewable energy site investigation',
    ],
  },
}

const icons: Record<string, React.ReactNode> = {
  mountain: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </svg>
  ),
  bridge: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M3 17h18M3 17V9a9 9 0 0 1 18 0v8M9 17V9.5M15 17V9.5" />
    </svg>
  ),
  leaf: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  ),
  building: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
      <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M8 10h.01M16 10h.01M12 14h.01M8 14h.01M16 14h.01" />
    </svg>
  ),
  landmark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <line x1="3" x2="21" y1="22" y2="22" />
      <line x1="6" x2="6" y1="18" y2="11" />
      <line x1="10" x2="10" y1="18" y2="11" />
      <line x1="14" x2="14" y1="18" y2="11" />
      <line x1="18" x2="18" y1="18" y2="11" />
      <polygon points="12 2 20 7 4 7" />
    </svg>
  ),
  zap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
}

export default function IndustriesContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-bg-primary overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: [
              'radial-gradient(ellipse 55% 65% at 100% 0%, rgba(168,183,157,0.12) 0%, transparent 60%)',
              'radial-gradient(ellipse 45% 55% at 0% 100%, rgba(185,157,122,0.08) 0%, transparent 55%)',
            ].join(','),
          }}
        />
        <div className="container-pvgc pt-32 pb-20 lg:pt-40 lg:pb-24 relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: ease.premium }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="block w-6 h-px bg-sage" />
            <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
              Industries
            </span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-end">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: ease.premium }}
              className="font-heading font-bold text-text-primary leading-[1.04] tracking-[-0.03em] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
            >
              Trusted across<br />critical sectors.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: ease.premium }}
              className="font-body text-body-lg text-text-secondary leading-relaxed"
            >
              PVGC laboratory services support engineering decisions across the
              full spectrum of geotechnical applications — from open-pit mine
              closures to urban infrastructure development and environmental remediation.
            </motion.p>
          </div>
        </div>
      </section>

      {/* KPI strip */}
      <KPIStrip items={industriesKPIs} className="bg-bg-primary" />

      {/* Industry sections */}
      {INDUSTRIES.map((industry, i) => {
        const details = industryDetails[industry.id]
        const isEven = i % 2 === 0
        return (
          <section
            key={industry.id}
            id={industry.id}
            className={isEven ? 'bg-bg-secondary' : 'bg-bg-primary'}
          >
            <div className="container-pvgc section-py">

              {/* Header */}
              <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16 items-start mb-12 lg:mb-16">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportProps}
                  transition={{ duration: 0.8, ease: ease.premium }}
                >
                  <div className="w-12 h-12 rounded-xl bg-surface border border-border-light flex items-center justify-center text-text-muted mb-6">
                    {icons[industry.icon]}
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-mono text-mono-sm text-text-muted">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="w-4 h-px bg-border" />
                  </div>
                  <h2
                    className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.025em]"
                    style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}
                  >
                    {industry.name}
                  </h2>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportProps}
                  transition={{ duration: 0.8, delay: 0.15, ease: ease.premium }}
                  className="font-body text-body-lg text-text-secondary leading-relaxed"
                >
                  {industry.description}
                </motion.p>
              </div>

              {/* Tests + Applications */}
              {details && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportProps}
                  transition={{ duration: 0.8, delay: 0.1, ease: ease.premium }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {/* Relevant tests */}
                  <div className="bg-surface border border-border-light rounded-xl p-7">
                    <p className="font-mono text-label-sm uppercase tracking-widest text-text-muted mb-5">
                      Relevant Tests
                    </p>
                    <ul className="space-y-2.5">
                      {details.tests.map((t) => (
                        <li key={t} className="flex items-center gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-sage shrink-0" />
                          <span className="font-body text-body-sm text-text-secondary">{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Applications */}
                  <div className="bg-surface border border-border-light rounded-xl p-7">
                    <p className="font-mono text-label-sm uppercase tracking-widest text-text-muted mb-5">
                      Key Applications
                    </p>
                    <ul className="space-y-2.5">
                      {details.applications.map((a) => (
                        <li key={a} className="flex items-center gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-brown-light shrink-0" />
                          <span className="font-body text-body-sm text-text-secondary">{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </div>
          </section>
        )
      })}

      {/* Capability Finder */}
      <CapabilityFinder background="bg-bg-primary" />

      {/* CTA */}
      <section className="bg-bg-secondary">
        <div className="container-pvgc section-py">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
            className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 p-8 lg:p-12 bg-surface border border-border rounded-2xl"
          >
            <div className="max-w-lg">
              <p className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark mb-3">
                Your Industry
              </p>
              <h2
                className="font-heading font-bold text-text-primary leading-tight tracking-tight"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
              >
                Don't see your sector? Let's talk.
              </h2>
              <p className="font-body text-body-md text-text-secondary leading-relaxed mt-3">
                PVGC supports any geotechnical application that requires
                precision testing and defensible data. Reach out to discuss your project.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 font-body font-medium text-body-md px-7 py-3.5 rounded-full bg-text-primary text-bg-primary hover:bg-brown transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm"
              >
                Start a Conversation
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
