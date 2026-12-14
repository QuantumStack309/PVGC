'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { ease, viewportProps } from '@/lib/animations'
import { INDUSTRIES, SERVICE_CATEGORIES, INDUSTRY_SERVICE_MAP } from '@/lib/constants'
import { SectionLabel } from '@/components/ui/Badge'

// ─────────────────────────────────────────────────────────────────────────────
// Capability Finder — pick your industry, see the relevant test categories
// and standards. A small, genuinely useful interactive tool (not decorative),
// built entirely from content already on the site.
// ─────────────────────────────────────────────────────────────────────────────

export function CapabilityFinder({ background = 'bg-bg-secondary' }: { background?: string }) {
  const [active, setActive] = useState<string>(INDUSTRIES[0].id)

  const matched = useMemo(() => {
    const slugs = INDUSTRY_SERVICE_MAP[active] ?? []
    return SERVICE_CATEGORIES.filter((c) => slugs.includes(c.slug))
  }, [active])

  return (
    <section className={background}>
      <div className="container-pvgc section-py">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportProps}
          transition={{ duration: 0.8, ease: ease.premium }}
          className="mb-10 lg:mb-14"
        >
          <SectionLabel className="mb-6">Capability Finder</SectionLabel>
          <h2
            className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.028em] max-w-xl"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            Not sure which tests you need?
          </h2>
          <p className="font-body text-body-md text-text-secondary mt-4 max-w-lg">
            Select your industry and we&apos;ll surface the test categories and standards
            our clients in that sector rely on most.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 lg:gap-10">
          {/* Industry picker */}
          <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible scrollbar-none pb-1 lg:pb-0">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                onClick={() => setActive(ind.id)}
                className={`shrink-0 text-left font-body text-body-sm font-medium px-4 py-3 rounded-xl border transition-all duration-200 ${
                  active === ind.id
                    ? 'bg-text-primary text-bg-primary border-text-primary'
                    : 'bg-surface text-text-secondary border-border hover:border-sage hover:bg-sage-surface'
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>

          {/* Results */}
          <div className="bg-surface border border-border rounded-2xl p-6 lg:p-8 min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: ease.premium }}
              >
                <p className="font-mono text-label-sm uppercase tracking-widest text-text-muted mb-5">
                  Recommended for {INDUSTRIES.find((i) => i.id === active)?.name}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {matched.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/services#${cat.slug}`}
                      className="group flex items-start gap-3 p-4 rounded-xl border border-border-light hover:border-sage hover:bg-sage-surface transition-all duration-200"
                    >
                      <div className="w-6 h-6 rounded-full bg-sage-surface border border-sage-subtle flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} className="text-sage-dark" strokeWidth={2.5} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-body text-body-sm font-semibold text-text-primary mb-0.5">
                          {cat.category}
                        </p>
                        <p className="font-mono text-mono-sm text-text-muted">
                          {cat.services.length} test method{cat.services.length === 1 ? '' : 's'}
                        </p>
                      </div>
                      <ArrowRight size={14} className="text-text-muted group-hover:text-sage-dark group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                    </Link>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
