'use client'

import { motion } from 'framer-motion'
import { Layers, Maximize2, Settings, BadgeCheck, FileText, Headphones } from 'lucide-react'
import { ease, viewportProps, staggerContainer, fadeUp } from '@/lib/animations'
import { DIFFERENTIATORS } from '@/lib/constants'

// ─── Icon map ─────────────────────────────────────────────────────────────────

const iconMap: Record<string, React.ReactNode> = {
  layers:       <Layers      size={18} strokeWidth={1.4} />,
  maximize:     <Maximize2   size={18} strokeWidth={1.4} />,
  tool:         <Settings    size={18} strokeWidth={1.4} />,
  'badge-check':<BadgeCheck  size={18} strokeWidth={1.4} />,
  'file-text':  <FileText    size={18} strokeWidth={1.4} />,
  headphones:   <Headphones  size={18} strokeWidth={1.4} />,
}

// ─── Component ────────────────────────────────────────────────────────────────

export function WhyPVGCSection() {
  return (
    <section className="bg-bg-primary">
      <div className="container-pvgc section-py">

        {/* ── Header ──────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 items-end mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                Why PVGC
              </span>
              <span className="block w-6 h-px bg-sage" />
            </div>
            <h2
              className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.028em] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
            >
              Capabilities that go beyond<br />the standard laboratory.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, delay: 0.15, ease: ease.premium }}
            className="font-body text-body-lg text-text-secondary leading-relaxed"
          >
            PVGC combines institutional-level research capability with the
            responsiveness and precision of a dedicated specialist laboratory —
            delivering results that stand up to the most demanding engineering
            and regulatory scrutiny.
          </motion.p>
        </div>

        {/* ── Feature grid ─────────────────────────────────────── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportProps}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {DIFFERENTIATORS.map((d, i) => (
            <motion.div
              key={d.title}
              variants={fadeUp}
              className="group relative bg-surface border border-border-light rounded-2xl p-8 hover:border-sage hover:shadow-sage transition-all duration-400"
            >
              {/* Index */}
              <span className="absolute top-6 right-7 font-mono text-mono-sm text-text-muted opacity-40">
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* Icon */}
              <div className="w-10 h-10 rounded-lg bg-bg-secondary group-hover:bg-sage-surface border border-border group-hover:border-sage-subtle flex items-center justify-center text-text-muted group-hover:text-sage-dark transition-all duration-300 mb-6">
                {iconMap[d.icon] ?? <Settings size={18} strokeWidth={1.4} />}
              </div>

              {/* Title */}
              <h3 className="font-heading font-semibold text-heading-sm text-text-primary mb-3 tracking-tight">
                {d.title}
              </h3>

              {/* Body */}
              <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                {d.description}
              </p>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-6 right-6 h-px bg-sage origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
