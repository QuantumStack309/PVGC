'use client'

import { motion } from 'framer-motion'
import { ease, viewportProps } from '@/lib/animations'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'

// ─────────────────────────────────────────────────────────────────────────────
// Reusable KPI / metrics strip. Every number passed in should be real and
// derivable from the site's own content (counts of services, standards,
// case studies, etc.) — never an invented business metric like "98% on-time".
// ─────────────────────────────────────────────────────────────────────────────

export interface KPIItem {
  end:      number
  suffix?:  string
  prefix?:  string
  decimals?: number
  label:    string
  sub?:     string
}

interface KPIStripProps {
  items: KPIItem[]
  variant?: 'bar' | 'cards'
  className?: string
}

// Tailwind needs literal class names to find at build time — no dynamic `grid-cols-${n}`.
const CARD_COLS: Record<number, string> = {
  1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4',
}

export function KPIStrip({ items, variant = 'bar', className = '' }: KPIStripProps) {
  if (variant === 'cards') {
    const cols = CARD_COLS[Math.min(items.length, 4)] ?? CARD_COLS[4]
    return (
      <div className={`grid grid-cols-2 ${cols} gap-4 ${className}`}>
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.7, delay: i * 0.08, ease: ease.premium }}
            className="bg-surface border border-border rounded-2xl px-6 py-6"
          >
            <p
              className="font-heading font-extrabold text-text-primary leading-none tracking-tight mb-2"
              style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.25rem)' }}
            >
              <AnimatedCounter end={item.end} suffix={item.suffix} prefix={item.prefix} decimals={item.decimals} delay={i * 0.08} />
            </p>
            <p className="font-body text-body-xs font-medium text-text-secondary leading-tight">{item.label}</p>
            {item.sub && <p className="font-mono text-mono-sm text-text-muted mt-1">{item.sub}</p>}
          </motion.div>
        ))}
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportProps}
      transition={{ duration: 0.8, ease: ease.premium }}
      className={`relative border-y border-border-light ${className}`}
    >
      <motion.div
        className="absolute top-0 left-0 h-px bg-gradient-to-r from-sage/60 via-brown-light/40 to-transparent"
        initial={{ width: 0 }}
        whileInView={{ width: '55%' }}
        viewport={viewportProps}
        transition={{ duration: 1.3, delay: 0.15, ease: ease.premium }}
      />
      <div className="flex flex-wrap items-stretch divide-x divide-border-light">
        {items.map((item, i) => (
          <div key={item.label} className="flex-1 min-w-[130px] px-5 py-6 lg:px-7">
            <p
              className="font-heading font-extrabold text-text-primary leading-none tracking-tight mb-1.5"
              style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.5rem)' }}
            >
              <AnimatedCounter end={item.end} suffix={item.suffix} prefix={item.prefix} decimals={item.decimals} delay={i * 0.08} />
            </p>
            <p className="font-body text-body-xs text-text-secondary font-medium leading-tight">{item.label}</p>
            {item.sub && <p className="font-mono text-mono-sm text-text-muted mt-0.5 hidden sm:block">{item.sub}</p>}
          </div>
        ))}
      </div>
    </motion.div>
  )
}
