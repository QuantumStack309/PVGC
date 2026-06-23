'use client'

import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion'
import { ease, staggerContainer, fadeUp, viewportProps } from '@/lib/animations'

// ─── Data ─────────────────────────────────────────────────────────────────────

const pillars = [
  {
    number: '01',
    title:  'Tailings Characterization',
    body:   'Specialized expertise in critical state line (CSL) determination and advanced tailings testing for safe, defensible tailings storage facility design.',
  },
  {
    number: '02',
    title:  'Liquefaction Assessment',
    body:   'Monotonic and cyclic triaxial and direct simple shear testing programs purpose-built to evaluate earthquake-induced liquefaction potential.',
  },
  {
    number: '03',
    title:  'Rock Discontinuity Testing',
    body:   'Custom-designed direct shear apparatus delivering precision rock joint characterization unavailable in standard commercial laboratory equipment.',
  },
]

const trustStats = [
  { end: 40, suffix: '+',  label: 'ASTM Standards',    sub: 'Fully accredited methods'  },
  { end: 7,  suffix: '',   label: 'Test Categories',   sub: 'Soil, rock & hydraulic'    },
  { end: 24, suffix: 'hr', label: 'Report Turnaround', sub: 'Fast-track available'      },
  { end: 15, suffix: '+',  label: 'Years Expertise',   sub: 'Senior geotechnical team'  },
]

// ─── AnimatedStat ─────────────────────────────────────────────────────────────

function AnimatedStat({
  end, suffix, delay = 0,
}: {
  end: number; suffix: string; delay?: number
}) {
  const count   = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))
  const ref     = useRef<HTMLSpanElement>(null)
  const inView  = useInView(ref, { once: true, margin: '-60px 0px' })

  useEffect(() => {
    if (!inView) return
    const ctrl = animate(count, end, { duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] })
    return ctrl.stop
  }, [inView, count, end, delay])

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>{suffix}
    </span>
  )
}

// ─── Component ────────────────────────────────────────────────────────────────

export function TrustSection() {
  return (
    <section className="relative bg-bg-secondary overflow-hidden">

      {/* Engineering dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle, #5C5C55 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="container-pvgc section-py relative">

        {/* Header row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end mb-16 lg:mb-20">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                Our Expertise
              </span>
              <span className="block w-6 h-px bg-sage" />
            </div>
            <h2
              className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.028em] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
            >
              Built on decades of<br />
              geotechnical precision.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, delay: 0.15, ease: ease.premium }}
          >
            <p className="font-body text-body-lg text-text-secondary leading-relaxed mb-5">
              PVGC operates a fully equipped advanced geotechnical laboratory
              delivering testing programs that support the most demanding
              engineering decisions in mining, infrastructure, and environmental
              sectors.
            </p>
            <p className="font-body text-body-md text-text-muted leading-relaxed">
              Every test is performed in strict accordance with current ASTM
              International standards — producing defensible data your team can
              rely on for design, regulatory submissions, and independent review.
            </p>
          </motion.div>
        </div>

        {/* Architectural stat wall */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportProps}
          transition={{ duration: 0.8, delay: 0.1, ease: ease.premium }}
          className="grid grid-cols-2 lg:grid-cols-4 border border-border-light rounded-2xl overflow-hidden mb-16 lg:mb-20"
        >
          {trustStats.map((stat, i) => (
            <div
              key={stat.label}
              className="group relative px-7 py-9 lg:px-8 lg:py-11 border-r border-b lg:border-b-0 [&:nth-child(2)]:border-b-0 last:border-r-0 border-border-light bg-surface hover:bg-sage-surface transition-colors duration-400"
            >
              <p
                className="font-heading font-extrabold text-text-primary leading-none tracking-tight mb-2.5"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)' }}
              >
                <AnimatedStat end={stat.end} suffix={stat.suffix} delay={0.4 + i * 0.1} />
              </p>
              <p className="font-body text-body-sm font-semibold text-text-secondary mb-1">
                {stat.label}
              </p>
              <p className="font-mono text-mono-sm text-text-muted hidden sm:block">
                {stat.sub}
              </p>
              <div className="absolute bottom-0 left-6 right-6 h-px bg-sage origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full" />
            </div>
          ))}
        </motion.div>

        {/* Three pillars */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportProps}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
        >
          {pillars.map((pillar) => (
            <motion.div key={pillar.number} variants={fadeUp} className="group">
              <span className="font-mono text-mono-sm text-text-muted tracking-widest block mb-5">
                {pillar.number}
              </span>
              <div className="w-10 h-px bg-sage mb-6 group-hover:w-16 transition-all duration-500" />
              <h3 className="font-heading font-semibold text-heading-sm text-text-primary mb-3 tracking-tight">
                {pillar.title}
              </h3>
              <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust use-cases */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportProps}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 lg:mt-20 pt-10 border-t border-border-light"
        >
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
            <p className="font-mono text-label-sm text-text-muted uppercase tracking-widest">
              Trusted for
            </p>
            {[
              'Mine Tailings Design',
              'Dam Safety Reviews',
              'Slope Stability Analysis',
              'Foundation Engineering',
              'Environmental Remediation',
            ].map((use) => (
              <div key={use} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-sage shrink-0" />
                <span className="font-body text-body-xs text-text-secondary">{use}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}
