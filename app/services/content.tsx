'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { ease, viewportProps, staggerContainer, fadeUp } from '@/lib/animations'
import { SERVICE_CATEGORIES, CONTACT_INFO } from '@/lib/constants'
import { EquipmentGallery } from '@/components/sections/EquipmentGallery'
import { KPIStrip, type KPIItem } from '@/components/sections/KPIStrip'

// ─── Derived KPIs (computed from the actual service data, never invented) ────

const TOTAL_TEST_METHODS = SERVICE_CATEGORIES.reduce((sum, c) => sum + c.services.length, 0)
const TOTAL_ASTM_STANDARDS = new Set(
  SERVICE_CATEGORIES.flatMap((c) => c.services.flatMap((s) => s.astm?.split(',').map((x) => x.trim()) ?? []))
).size

const servicesKPIs: KPIItem[] = [
  { end: SERVICE_CATEGORIES.length, label: 'Test Categories', sub: 'Soil, rock & hydraulic' },
  { end: TOTAL_TEST_METHODS, label: 'Distinct Test Methods', sub: 'Across all categories' },
  { end: TOTAL_ASTM_STANDARDS, suffix: '+', label: 'ASTM Standards Referenced', sub: 'Fully accredited' },
  { end: 100, suffix: '%', label: 'ASTM Compliant', sub: 'Every test, every time' },
]

// ─── Category nav with scroll spy ─────────────────────────────────────────────

function CategoryNav({ active }: { active: string }) {
  return (
    <div className="sticky top-16 z-40 bg-bg-primary/96 backdrop-blur-md border-b border-border-light">
      <div className="container-pvgc">
        <div className="flex items-center gap-1.5 py-3 overflow-x-auto scrollbar-none">
          {SERVICE_CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.slug}`}
              className={`shrink-0 font-body text-body-xs font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                active === cat.slug
                  ? 'bg-text-primary text-bg-primary'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-secondary border border-transparent hover:border-border-light'
              }`}
            >
              {cat.category}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Service section ──────────────────────────────────────────────────────────

function ServiceSection({
  cat, index,
}: {
  cat: (typeof SERVICE_CATEGORIES)[number]
  index: number
}) {
  const isEven = index % 2 === 0

  return (
    <section
      id={cat.slug}
      className={`scroll-mt-32 ${isEven ? 'bg-bg-primary' : 'bg-bg-secondary'}`}
    >
      <div className="container-pvgc section-py">

        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="font-mono text-mono-sm text-text-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="w-4 h-px bg-border" />
              {cat.highlight && (
                <span className="font-mono text-mono-sm text-sage-dark bg-sage-surface border border-sage-subtle px-2 py-0.5 rounded-sm">
                  Core Specialization
                </span>
              )}
            </div>
            <h2
              className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}
            >
              {cat.category}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, delay: 0.15, ease: ease.premium }}
          >
            <p className="font-body text-body-lg text-text-secondary leading-relaxed">
              {cat.description}
            </p>
          </motion.div>
        </div>

        {/* Service grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportProps}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {cat.services.map((service) => (
            <motion.div
              key={service.name}
              variants={fadeUp}
              className="group bg-surface border border-border-light rounded-xl p-5 hover:border-sage hover:shadow-sage transition-all duration-300"
            >
              <div className="flex items-start gap-2.5 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-sage shrink-0 mt-1.5" />
                <p className="font-body text-body-sm font-medium text-text-primary leading-snug">
                  {service.name}
                </p>
              </div>
              {service.astm && (
                <div className="flex flex-wrap gap-1 pl-4">
                  {service.astm.split(',').map((ref) => (
                    <span
                      key={ref.trim()}
                      className="font-mono text-[0.62rem] text-brown-dark bg-brown-surface border border-brown-warm px-2 py-0.5 rounded-sm whitespace-nowrap"
                    >
                      {ref.trim()}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Section footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportProps}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex items-center justify-between pt-8 border-t border-border-light"
        >
          <p className="font-body text-body-xs text-text-muted">
            {cat.services.length} test{cat.services.length !== 1 ? 's' : ''} available · All ASTM compliant
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 font-body text-body-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200"
          >
            Request {cat.category} testing
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ServicesContent() {
  const [activeSection, setActiveSection] = useState(SERVICE_CATEGORIES[0].slug)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )
    SERVICE_CATEGORIES.forEach((cat) => {
      const el = document.getElementById(cat.slug)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative bg-bg-primary overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: [
              'radial-gradient(ellipse 60% 70% at 100% 0%, rgba(168,183,157,0.14) 0%, transparent 60%)',
              'radial-gradient(ellipse 50% 50% at 0% 100%, rgba(185,157,122,0.09) 0%, transparent 55%)',
            ].join(','),
          }}
        />

        <div className="container-pvgc pt-32 pb-20 lg:pt-40 lg:pb-24 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: ease.premium }}
                className="flex items-center gap-3 mb-8"
              >
                <span className="block w-6 h-px bg-sage" />
                <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                  Testing Services
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease: ease.premium }}
                className="font-heading font-bold text-text-primary leading-[1.04] tracking-[-0.03em] text-balance mb-6"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
              >
                Precision testing.<br />
                <span
                  style={{
                    background: 'linear-gradient(135deg, #7A9475 0%, #9E8463 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Defensible data.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25, ease: ease.premium }}
                className="font-body text-body-lg text-text-secondary leading-relaxed mb-8"
              >
                Seven specialized testing categories. Forty-plus ASTM standards.
                Every test performed in strict compliance — producing data your
                team can rely on for design, regulatory submission, and independent review.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: ease.premium }}
                className="flex flex-wrap items-center gap-3 mb-8"
              >
                {[
                  { label: '40+ ASTM Standards' },
                  { label: '7 Test Categories' },
                  { label: 'ISO 17025 Aligned' },
                ].map((badge) => (
                  <span
                    key={badge.label}
                    className="font-mono text-mono-sm text-sage-dark bg-sage-surface border border-sage-subtle px-3 py-1.5 rounded-sm"
                  >
                    {badge.label}
                  </span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.55 }}
                className="flex flex-wrap items-center gap-3"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 font-body font-medium text-body-md px-7 py-3.5 rounded-full bg-text-primary text-bg-primary hover:bg-brown transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm"
                >
                  Request a Quote
                  <ArrowRight size={15} />
                </Link>
                <a
                  href="#strength-stiffness"
                  className="inline-flex items-center gap-2 font-body font-medium text-body-md text-text-secondary hover:text-text-primary transition-colors duration-200"
                >
                  Explore services
                  <ChevronDown size={15} />
                </a>
              </motion.div>
            </div>

            {/* Right: category index */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: ease.premium }}
              className="hidden lg:block"
            >
              <div className="bg-surface border border-border rounded-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-border-light flex items-center justify-between">
                  <span className="font-mono text-label-sm uppercase tracking-widest text-text-muted">
                    Service Categories
                  </span>
                  <span className="font-mono text-mono-sm text-text-muted">
                    {SERVICE_CATEGORIES.length} total
                  </span>
                </div>
                <div className="divide-y divide-border-light">
                  {SERVICE_CATEGORIES.map((cat, i) => (
                    <a
                      key={cat.id}
                      href={`#${cat.slug}`}
                      className="group flex items-center justify-between px-6 py-3.5 hover:bg-sage-surface transition-colors duration-200"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-mono-sm text-text-muted w-6">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-body text-body-sm text-text-secondary group-hover:text-text-primary transition-colors font-medium">
                          {cat.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {cat.highlight && (
                          <span className="font-mono text-[0.58rem] text-sage-dark bg-sage-surface border border-sage-subtle px-1.5 py-0.5 rounded-sm">
                            ★
                          </span>
                        )}
                        <span className="font-mono text-mono-sm text-text-muted">
                          {cat.services.length}
                        </span>
                        <ArrowUpRight size={12} className="text-text-muted opacity-0 group-hover:opacity-60 transition-opacity" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── KPI strip ─────────────────────────────────────────────── */}
      <KPIStrip items={servicesKPIs} className="bg-bg-primary" />

      {/* ── Sticky category nav ───────────────────────────────────── */}
      <CategoryNav active={activeSection} />

      {/* ── Service sections ──────────────────────────────────────── */}
      {SERVICE_CATEGORIES.map((cat, index) => (
        <ServiceSection key={cat.id} cat={cat} index={index} />
      ))}

      {/* ── Equipment gallery ─────────────────────────────────────── */}
      <EquipmentGallery />

      {/* ── Bottom CTA ────────────────────────────────────────────── */}
      <section className="bg-bg-secondary">
        <div className="container-pvgc section-py">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
            className="bg-surface border border-border rounded-2xl px-8 py-14 lg:px-14 lg:py-18 relative overflow-hidden"
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(ellipse 60% 80% at 80% 20%, rgba(168,183,157,0.10) 0%, transparent 60%)',
              }}
            />
            <div className="relative max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="block w-6 h-px bg-sage" />
                <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                  Start a Project
                </span>
              </div>
              <h2
                className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.028em] mb-5"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
              >
                Ready to start your testing program?
              </h2>
              <p className="font-body text-body-lg text-text-secondary leading-relaxed mb-8">
                Submit an inquiry and our team will provide a detailed scope,
                timeline, and cost estimate within 24 hours.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 font-body font-medium text-body-md px-7 py-3.5 rounded-full bg-text-primary text-bg-primary hover:bg-brown transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm"
                >
                  Request a Quote
                  <ArrowRight size={15} />
                </Link>
                {CONTACT_INFO.email && (
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-body text-body-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
                  >
                    {CONTACT_INFO.email}
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
