'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, FlaskConical, ClipboardList } from 'lucide-react'
import { ease, viewportProps } from '@/lib/animations'
import { FEATURED_ASTM } from '@/lib/constants'

// ─── Data ─────────────────────────────────────────────────────────────────────

const highlights = [
  {
    icon:  <ShieldCheck size={18} strokeWidth={1.5} />,
    title: 'Full ASTM Compliance',
    body:  'Every test performed in strict accordance with current ASTM International standards — producing data defensible in design, regulatory review, and litigation.',
  },
  {
    icon:  <FlaskConical size={18} strokeWidth={1.5} />,
    body:  'Dedicated laboratory equipment maintained to the highest calibration standards, with routine QC programs ensuring data integrity across all test programs.',
    title: 'Laboratory Quality Assurance',
  },
  {
    icon:  <ClipboardList size={18} strokeWidth={1.5} />,
    title: 'Integrated Reporting',
    body:  'Comprehensive data packages with professional engineering interpretation — not raw numbers alone, but insights your team can act on immediately.',
  },
]

// Duplicate array so marquee loops seamlessly
const marqueeStds = [...FEATURED_ASTM, ...FEATURED_ASTM]

// ─── Component ────────────────────────────────────────────────────────────────

export function StandardsSection() {
  return (
    <section className="bg-bg-secondary overflow-hidden">
      <div className="section-py">

        {/* ── Container: header + highlights ───────────────────── */}
        <div className="container-pvgc mb-16 lg:mb-20">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
            className="max-w-2xl mb-14"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                Standards & Quality
              </span>
              <span className="block w-6 h-px bg-sage" />
            </div>
            <h2
              className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.028em]"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
            >
              Precision you can<br />stand behind.
            </h2>
          </motion.div>

          {/* Highlight cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportProps}
                transition={{ duration: 0.7, delay: i * 0.12, ease: ease.premium }}
                className="bg-surface border border-border-light rounded-2xl p-7 hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-9 h-9 rounded-lg bg-sage-surface border border-sage-subtle text-sage-dark flex items-center justify-center mb-5">
                  {h.icon}
                </div>
                <h3 className="font-heading font-semibold text-body-lg text-text-primary mb-2.5 tracking-tight">
                  {h.title}
                </h3>
                <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                  {h.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── ASTM Marquee ─────────────────────────────────────── */}
        <div className="border-t border-b border-border-light py-5 overflow-hidden">
          <div className="flex items-center gap-0">
            <motion.div
              className="flex items-center gap-5 shrink-0"
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                duration: 28,
                ease: 'linear',
                repeat: Infinity,
              }}
              style={{ willChange: 'transform' }}
            >
              {marqueeStds.map((std, i) => (
                <span
                  key={`${std}-${i}`}
                  className="shrink-0 inline-flex items-center gap-2"
                >
                  <span className="font-mono text-mono-md text-brown-dark bg-brown-surface border border-brown-warm px-3 py-1 rounded-sm whitespace-nowrap">
                    ASTM {std}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-border shrink-0" />
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* ── Container: bottom statement ──────────────────────── */}
        <div className="container-pvgc mt-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
            className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 p-8 lg:p-10 bg-surface border border-border rounded-2xl"
          >
            <div className="flex items-start gap-5">
              <div className="w-10 h-10 rounded-full bg-sage-surface border border-sage-subtle text-sage-dark flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck size={16} strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-heading font-semibold text-body-lg text-text-primary mb-1 tracking-tight">
                  Every test, every time — ASTM compliant.
                </p>
                <p className="font-body text-body-sm text-text-muted">
                  40+ ASTM standards across 7 testing categories.
                  Custom apparatus where standards exceed commercial equipment capability.
                </p>
              </div>
            </div>
            <div className="shrink-0">
              <span className="font-mono text-mono-sm text-sage-dark bg-sage-surface border border-sage-subtle px-3 py-1.5 rounded-sm">
                ISO 17025 Aligned
              </span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
