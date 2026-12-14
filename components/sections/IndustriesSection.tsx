'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { ease, viewportProps } from '@/lib/animations'
import { INDUSTRIES } from '@/lib/constants'

const icons: Record<string, React.ReactNode> = {
  mountain: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </svg>
  ),
  bridge: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M3 17h18M3 17V9a9 9 0 0 1 18 0v8M9 17V9.5M15 17V9.5" />
    </svg>
  ),
  leaf: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  ),
  building: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
      <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M8 10h.01M16 10h.01M12 14h.01M8 14h.01M16 14h.01" />
    </svg>
  ),
  landmark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <line x1="3" x2="21" y1="22" y2="22" />
      <line x1="6" x2="6" y1="18" y2="11" />
      <line x1="10" x2="10" y1="18" y2="11" />
      <line x1="14" x2="14" y1="18" y2="11" />
      <line x1="18" x2="18" y1="18" y2="11" />
      <polygon points="12 2 20 7 4 7" />
    </svg>
  ),
  zap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  compass: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  ),
}

export function IndustriesSection() {
  return (
    <section className="bg-bg-primary">
      <div className="container-pvgc section-py">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                Industries Served
              </span>
              <span className="block w-6 h-px bg-sage" />
            </div>
            <h2
              className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.028em]"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
            >
              Trusted across<br />critical sectors.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, delay: 0.15, ease: ease.premium }}
            className="font-body text-body-lg text-text-secondary leading-relaxed"
          >
            PVGC laboratory services support engineering decisions across the
            full spectrum of geotechnical applications — from open-pit mine
            closures to urban infrastructure development.
          </motion.p>
        </div>

        {/* Industry grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border-light rounded-2xl overflow-hidden">
          {INDUSTRIES.map((industry, i) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={viewportProps}
              transition={{ duration: 0.5, delay: i * 0.07, ease: ease.premium }}
              className="group bg-surface hover:bg-sage-surface transition-colors duration-400 p-8 lg:p-10 relative overflow-hidden cursor-pointer"
            >
              {/* Ghost index number */}
              <span
                className="absolute -bottom-3 -right-1 font-heading font-extrabold text-text-primary/[0.04] group-hover:text-sage/[0.12] transition-colors duration-500 leading-none select-none pointer-events-none"
                style={{ fontSize: 'clamp(4rem, 7vw, 5.5rem)' }}
                aria-hidden
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* Icon */}
              <div className="w-10 h-10 rounded-lg bg-bg-secondary group-hover:bg-sage-subtle border border-border-light group-hover:border-sage-subtle flex items-center justify-center text-text-muted group-hover:text-sage-dark transition-all duration-300 mb-6 relative z-10">
                {icons[industry.icon]}
              </div>

              {/* Name */}
              <h3 className="font-heading font-semibold text-heading-sm text-text-primary mb-3 tracking-tight relative z-10">
                {industry.name}
              </h3>

              {/* Description */}
              <p className="font-body text-body-sm text-text-secondary leading-relaxed relative z-10">
                {industry.description}
              </p>

              {/* Hover arrow */}
              <div className="absolute top-6 right-6 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300 z-10">
                <ArrowUpRight size={16} className="text-sage-dark" />
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-6 right-6 h-px bg-sage origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full" />
            </motion.div>
          ))}
        </div>

        {/* Bottom link */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportProps}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <Link
            href="/industries"
            className="group inline-flex items-center gap-2 font-body text-body-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200"
          >
            Explore all industries
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>
        </motion.div>

      </div>
    </section>
  )
}
