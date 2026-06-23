'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { ease, viewportProps } from '@/lib/animations'
import { SERVICE_CATEGORIES } from '@/lib/constants'
import { padNumber } from '@/lib/utils'

export function CapabilitiesSection() {
  const [expanded, setExpanded] = useState<string | null>(null)
  const toggle = (id: string) => setExpanded((prev) => (prev === id ? null : id))

  return (
    <section className="bg-bg-primary">
      <div className="container-pvgc section-py">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                Testing Capabilities
              </span>
              <span className="block w-6 h-px bg-sage" />
            </div>
            <h2
              className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.028em]"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
            >
              Seven categories.<br />
              <span className="text-text-muted font-medium">Forty-plus standards.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-body-sm text-text-muted max-w-xs text-right hidden lg:block"
          >
            Select any category to explore available tests and applicable ASTM standards.
          </motion.p>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-border-light">
          {SERVICE_CATEGORIES.map((cat, index) => {
            const isOpen = expanded === cat.id
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportProps}
                transition={{ duration: 0.6, delay: index * 0.06, ease: ease.premium }}
              >
                {/* Row trigger */}
                <button
                  onClick={() => toggle(cat.id)}
                  className="group w-full flex items-center gap-6 lg:gap-10 py-6 text-left transition-colors duration-200"
                  aria-expanded={isOpen}
                >
                  <span className="font-mono text-mono-sm text-text-muted tracking-widest shrink-0 w-8">
                    {padNumber(index + 1)}
                  </span>
                  <span
                    className={`font-heading font-semibold tracking-tight flex-1 transition-colors duration-300 ${
                      isOpen ? 'text-text-primary' : 'text-text-secondary group-hover:text-text-primary'
                    }`}
                    style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)' }}
                  >
                    {cat.category}
                  </span>
                  <span className="hidden sm:block font-body text-body-xs text-text-muted shrink-0">
                    {cat.services.length} test{cat.services.length !== 1 ? 's' : ''}
                  </span>
                  {cat.highlight && (
                    <span className="hidden md:block font-mono text-mono-sm text-sage-dark bg-sage-surface border border-sage-subtle px-2.5 py-0.5 rounded-sm shrink-0">
                      Specialization
                    </span>
                  )}
                  <span className={`shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    isOpen ? 'border-sage bg-sage-surface' : 'border-border group-hover:border-sage'
                  }`}>
                    <AnimatePresence mode="wait" initial={false}>
                      {isOpen ? (
                        <motion.span key="minus" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                          <Minus size={12} strokeWidth={2} className="text-sage-dark" />
                        </motion.span>
                      ) : (
                        <motion.span key="plus" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                          <Plus size={12} strokeWidth={2} className="text-text-muted group-hover:text-sage-dark transition-colors" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </button>

                {/* Expandable panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: ease.premium }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pl-14 lg:pl-[4.5rem]">
                        <div className="bg-bg-secondary border border-border-light rounded-xl overflow-hidden">

                          {/* Panel header */}
                          <div className="px-7 py-4 border-b border-border-light flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                              {cat.highlight && (
                                <span className="font-mono text-mono-sm text-sage-dark bg-sage-surface border border-sage-subtle px-2.5 py-0.5 rounded-sm">
                                  Core Specialization
                                </span>
                              )}
                              <span className="font-body text-body-xs text-text-muted">
                                {cat.services.length} available test{cat.services.length !== 1 ? 's' : ''}
                              </span>
                            </div>
                            <span className="font-mono text-mono-sm text-text-muted">ASTM Compliant</span>
                          </div>

                          {/* 2-col body */}
                          <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr]">

                            {/* Description */}
                            <div className="px-7 py-6 border-b lg:border-b-0 lg:border-r border-border-light">
                              <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                                {cat.description}
                              </p>
                            </div>

                            {/* Service list */}
                            <div className="px-7 py-6 divide-y divide-border-light">
                              {cat.services.map((service, si) => (
                                <motion.div
                                  key={service.name}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.32, delay: si * 0.04, ease: ease.premium }}
                                  className="flex items-start justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                                >
                                  <div className="flex items-center gap-2.5">
                                    <span className="w-1 h-1 rounded-full bg-sage shrink-0 mt-1.5" />
                                    <span className="font-body text-body-sm text-text-primary">
                                      {service.name}
                                    </span>
                                  </div>
                                  {service.astm && (
                                    <div className="flex flex-wrap gap-1 justify-end shrink-0">
                                      {service.astm.split(',').map((ref) => (
                                        <span
                                          key={ref.trim()}
                                          className="font-mono text-[0.63rem] text-brown-dark bg-brown-surface border border-brown-warm px-2 py-0.5 rounded-sm whitespace-nowrap"
                                        >
                                          {ref.trim()}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
