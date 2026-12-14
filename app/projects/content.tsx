'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { ease, viewportProps, staggerContainer, fadeUp } from '@/lib/animations'
import { KPIStrip, type KPIItem } from '@/components/sections/KPIStrip'

// ─── Case study data ──────────────────────────────────────────────────────────

const projects = [
  {
    id: 'copper-tsf',
    title: 'Copper Mine TSF Characterization',
    client: 'Major Mining Corporation',
    location: 'British Columbia, Canada',
    industry: 'Mining & Tailings',
    year: '2023',
    scope: 'Advanced triaxial program to characterize monotonic and cyclic behavior of copper tailings, including critical state line (CSL) determination and undrained shear strength parameters for stability analysis.',
    tests: ['Cyclic Triaxial (ASTM D5311)', 'Monotonic CU Triaxial', 'CSL Determination', 'Grain Size & Atterberg Limits'],
    outcome: 'Critical state parameters established for TSF dam stability assessment under seismic loading. Results directly supported dam safety review submission to provincial regulator.',
    highlight: true,
  },
  {
    id: 'bridge-foundation',
    title: 'Highway Bridge Pier Foundation Study',
    client: 'Provincial Transportation Authority',
    location: 'Ontario, Canada',
    industry: 'Infrastructure',
    year: '2023',
    scope: 'Comprehensive soil characterization program to determine design parameters for deep foundation design at five bridge pier locations in soft lacustrine deposits.',
    tests: ['1-D Consolidation (ASTM D2435)', 'CU Triaxial (ASTM D4767)', 'Vane Shear', 'Specific Gravity & Gradation'],
    outcome: 'Settlement predictions and bearing capacity parameters delivered within 10 business days. Foundation design completed without re-investigation.',
    highlight: false,
  },
  {
    id: 'environmental-site',
    title: 'Industrial Site Remediation Assessment',
    client: 'Environmental Engineering Firm',
    location: 'New Brunswick, Canada',
    industry: 'Environmental',
    year: '2022',
    scope: 'Hydraulic conductivity and contaminant transport parameter testing to support design of low-permeability cap system over contaminated fill material.',
    tests: ['Flexible Wall Permeameter (ASTM D5084)', 'SWCC Determination (ASTM D6836)', 'Grain Size Analysis', 'Atterberg Limits'],
    outcome: 'Permeability and retention parameters delivered for regulatory submission. Cap design approved by provincial environmental authority.',
    highlight: false,
  },
  {
    id: 'seismic-liquefaction',
    title: 'Port Facility Seismic Liquefaction Study',
    client: 'Port Authority',
    location: 'Pacific Coast, Canada',
    industry: 'Infrastructure',
    year: '2022',
    scope: 'Cyclic triaxial and direct simple shear testing program to evaluate liquefaction resistance of marine sand deposits underlying existing wharf structures.',
    tests: ['Cyclic Triaxial (ASTM D5311)', 'Cyclic DSS (ASTM D8296)', 'Monotonic DSS (ASTM D6528)', 'Maximum & Minimum Density'],
    outcome: 'CRR curves and cyclic resistance ratios established for three distinct sand units. Results used to evaluate remediation requirements under updated seismic hazard.',
    highlight: false,
  },
  {
    id: 'hydropower-dam',
    title: 'Hydropower Dam Seepage Analysis',
    client: 'Energy Crown Corporation',
    location: 'Quebec, Canada',
    industry: 'Energy & Resources',
    year: '2021',
    scope: 'Hydraulic conductivity, filter compatibility, and internal erosion testing program to assess the potential for internal erosion through the embankment core and transition zones.',
    tests: ['High-Pressure Permeameter', 'Continuing Erosion Filter (CEF)', 'Filter Cohesion (Sandcastle)', 'Pinhole Test (ASTM D4647)'],
    outcome: 'Filter compatibility criteria confirmed for existing transitions. No evidence of internal erosion potential. Results supported dam safety review with no remediation required.',
    highlight: false,
  },
  {
    id: 'rock-slope',
    title: 'Open-Pit Mine Rock Slope Stability',
    client: 'International Mining Company',
    location: 'Western Canada',
    industry: 'Mining & Tailings',
    year: '2021',
    scope: 'Comprehensive rock testing program to characterize intact rock and discontinuity shear strength for pit slope stability analysis during expansion phase.',
    tests: ['Direct Shear of Discontinuities (ASTM D5607)', 'Triaxial Compressive Strength (ASTM D7012)', 'Point Load Index (ASTM D5731)', 'Leeb Hardness'],
    outcome: 'Friction angle and cohesion parameters established for three joint sets. Custom large-scale direct shear apparatus used for rough joint surfaces exceeding standard equipment limitations.',
    highlight: false,
  },
]

// ─── Component ────────────────────────────────────────────────────────────────

export default function ProjectsContent() {
  const featured = projects.find((p) => p.highlight)!
  const rest = projects.filter((p) => !p.highlight)

  // Derived from the case studies above — never invented.
  const distinctIndustries = new Set(projects.map((p) => p.industry)).size
  const distinctTests = new Set(projects.flatMap((p) => p.tests)).size
  const years = projects.map((p) => parseInt(p.year, 10))
  const yearSpan = Math.max(...years) - Math.min(...years) + 1

  const projectsKPIs: KPIItem[] = [
    { end: projects.length, label: 'Featured Case Studies', sub: 'Representative project work' },
    { end: distinctIndustries, label: 'Industries Represented', sub: 'Mining to energy & resources' },
    { end: distinctTests, label: 'Test Methods Applied', sub: 'Across all case studies' },
    { end: yearSpan, suffix: '+', label: 'Years of Project History', sub: `${Math.min(...years)}–${Math.max(...years)}` },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative bg-bg-primary overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: [
              'radial-gradient(ellipse 55% 65% at 100% 0%, rgba(168,183,157,0.12) 0%, transparent 60%)',
              'radial-gradient(ellipse 40% 50% at 0% 100%, rgba(231,215,165,0.09) 0%, transparent 55%)',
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
              Project Experience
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
              Where our data made the difference.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: ease.premium }}
              className="font-body text-body-lg text-text-secondary leading-relaxed"
            >
              PVGC has supported engineering teams across mining, infrastructure,
              environmental, and energy sectors with precision geotechnical data
              that informed critical design and regulatory decisions.
            </motion.p>
          </div>
        </div>
      </section>

      {/* KPI strip */}
      <KPIStrip items={projectsKPIs} className="bg-bg-primary" />

      {/* Featured project */}
      <section className="bg-bg-secondary">
        <div className="container-pvgc section-py">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
            className="flex items-center gap-3 mb-10"
          >
            <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
              Featured Project
            </span>
            <span className="block w-6 h-px bg-sage" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, delay: 0.1, ease: ease.premium }}
            className="bg-surface border border-border rounded-2xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr]">

              {/* Left content */}
              <div className="p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-border-light">
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="font-mono text-mono-sm text-sage-dark bg-sage-surface border border-sage-subtle px-2.5 py-0.5 rounded-sm">
                    {featured.industry}
                  </span>
                  <span className="font-mono text-mono-sm text-text-muted">
                    {featured.year}
                  </span>
                </div>

                <h2
                  className="font-heading font-bold text-text-primary leading-tight tracking-tight mb-4"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
                >
                  {featured.title}
                </h2>

                <div className="flex items-center gap-2 mb-6">
                  <MapPin size={13} className="text-text-muted shrink-0" />
                  <span className="font-body text-body-sm text-text-muted">
                    {featured.location}
                  </span>
                </div>

                <p className="font-body text-body-md text-text-secondary leading-relaxed mb-6">
                  {featured.scope}
                </p>

                <div className="p-5 bg-bg-secondary rounded-xl border border-border-light">
                  <p className="font-mono text-label-sm uppercase tracking-widest text-text-muted mb-3">
                    Outcome
                  </p>
                  <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                    {featured.outcome}
                  </p>
                </div>
              </div>

              {/* Right sidebar */}
              <div className="p-8 lg:p-10">
                <div className="mb-8">
                  <p className="font-mono text-label-sm uppercase tracking-widest text-text-muted mb-4">
                    Client
                  </p>
                  <p className="font-body text-body-sm text-text-secondary">
                    {featured.client}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-label-sm uppercase tracking-widest text-text-muted mb-4">
                    Tests Performed
                  </p>
                  <ul className="space-y-2.5">
                    {featured.tests.map((t) => (
                      <li key={t} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sage shrink-0 mt-1.5" />
                        <span className="font-body text-body-sm text-text-secondary">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project grid */}
      <section className="bg-bg-primary">
        <div className="container-pvgc section-py">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
            className="flex items-center gap-3 mb-12"
          >
            <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
              More Projects
            </span>
            <span className="block w-6 h-px bg-sage" />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportProps}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {rest.map((project) => (
              <motion.div
                key={project.id}
                variants={fadeUp}
                className="group bg-surface border border-border-light rounded-2xl p-7 hover:border-sage hover:shadow-sage transition-all duration-400 relative overflow-hidden"
              >
                <div className="flex items-start justify-between gap-3 mb-5">
                  <span className="font-mono text-mono-sm text-sage-dark bg-sage-surface border border-sage-subtle px-2 py-0.5 rounded-sm text-xs">
                    {project.industry}
                  </span>
                  <span className="font-mono text-mono-sm text-text-muted shrink-0">
                    {project.year}
                  </span>
                </div>

                <h3 className="font-heading font-semibold text-body-lg text-text-primary mb-2 tracking-tight leading-snug">
                  {project.title}
                </h3>

                <div className="flex items-center gap-1.5 mb-4">
                  <MapPin size={11} className="text-text-muted shrink-0" />
                  <span className="font-body text-body-xs text-text-muted">
                    {project.location}
                  </span>
                </div>

                <p className="font-body text-body-sm text-text-secondary leading-relaxed mb-5 line-clamp-3">
                  {project.scope}
                </p>

                <div className="flex flex-wrap gap-1">
                  {project.tests.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[0.6rem] text-brown-dark bg-brown-surface border border-brown-warm px-2 py-0.5 rounded-sm"
                    >
                      {t.split('(')[0].trim()}
                    </span>
                  ))}
                  {project.tests.length > 2 && (
                    <span className="font-mono text-[0.6rem] text-text-muted bg-bg-secondary border border-border px-2 py-0.5 rounded-sm">
                      +{project.tests.length - 2} more
                    </span>
                  )}
                </div>

                <div className="absolute bottom-0 left-6 right-6 h-px bg-sage origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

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
                Your Project
              </p>
              <h2
                className="font-heading font-bold text-text-primary leading-tight tracking-tight"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
              >
                Ready to add your project to this list?
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 font-body font-medium text-body-md px-7 py-3.5 rounded-full bg-text-primary text-bg-primary hover:bg-brown transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm shrink-0"
            >
              Request a Quote
              <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
