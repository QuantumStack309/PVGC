'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { ease, viewportProps } from '@/lib/animations'
import { SERVICE_CATEGORIES } from '@/lib/constants'

export function ServicesSection() {
  const [active, setActive] = useState(SERVICE_CATEGORIES[0].id)
  const activeCategory = SERVICE_CATEGORIES.find((c) => c.id === active)!

  return (
    <section className="bg-bg-secondary">
      <div className="container-pvgc section-py">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                Services
              </span>
              <span className="block w-6 h-px bg-sage" />
            </div>
            <h2
              className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.028em]"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
            >
              Comprehensive laboratory<br />services for every project.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 font-body text-body-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              View all services
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>
          </motion.div>
        </div>

        {/* Main panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportProps}
          transition={{ duration: 0.8, delay: 0.1, ease: ease.premium }}
          className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr]">

            {/* Sidebar */}
            <div className="border-b lg:border-b-0 lg:border-r border-border-light bg-bg-primary">

              {/* Mobile pill strip */}
              <div className="flex lg:hidden overflow-x-auto scrollbar-none p-3 gap-2">
                {SERVICE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActive(cat.id)}
                    className={`shrink-0 font-body text-body-xs font-medium px-4 py-2 rounded-full transition-all duration-200 ${
                      active === cat.id
                        ? 'bg-text-primary text-bg-primary'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-secondary'
                    }`}
                  >
                    {cat.category}
                  </button>
                ))}
              </div>

              {/* Desktop vertical nav */}
              <nav className="hidden lg:block p-3 space-y-0.5">
                <p className="font-mono text-label-sm uppercase tracking-widest text-text-muted px-4 pt-2 pb-3">
                  Categories
                </p>
                {SERVICE_CATEGORIES.map((cat, i) => (
                  <button
                    key={cat.id}
                    onClick={() => setActive(cat.id)}
                    className={`group w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-lg text-left transition-all duration-200 ${
                      active === cat.id
                        ? 'bg-text-primary text-bg-primary'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-secondary'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`font-mono text-mono-sm shrink-0 ${active === cat.id ? 'text-bg-primary/40' : 'text-text-muted'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-body text-body-sm font-medium truncate">
                        {cat.category}
                      </span>
                    </div>
                    {cat.highlight ? (
                      <span className={`font-mono text-[0.58rem] px-1.5 py-0.5 rounded-sm shrink-0 ${
                        active === cat.id
                          ? 'bg-bg-primary/15 text-bg-primary/80'
                          : 'bg-sage-surface text-sage-dark border border-sage-subtle'
                      }`}>
                        ★
                      </span>
                    ) : (
                      <ArrowRight
                        size={12}
                        className={`shrink-0 transition-all duration-200 ${
                          active === cat.id
                            ? 'text-bg-primary/50 opacity-100'
                            : 'text-text-muted opacity-0 group-hover:opacity-60 -translate-x-1 group-hover:translate-x-0'
                        }`}
                      />
                    )}
                  </button>
                ))}
              </nav>
            </div>

            {/* Content panel */}
            <div className="min-h-[420px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: ease.premium }}
                  className="h-full flex flex-col"
                >
                  {/* Panel header */}
                  <div className="px-8 lg:px-10 pt-8 pb-6 border-b border-border-light">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        {activeCategory.highlight && (
                          <span className="inline-block font-mono text-mono-sm text-sage-dark bg-sage-surface border border-sage-subtle px-2.5 py-0.5 rounded-sm mb-2.5">
                            Core Specialization
                          </span>
                        )}
                        <h3 className="font-heading font-semibold text-heading-md text-text-primary tracking-tight">
                          {activeCategory.category}
                        </h3>
                      </div>
                      <span className="font-mono text-mono-sm text-text-muted bg-bg-secondary border border-border px-3 py-1.5 rounded-full shrink-0">
                        {activeCategory.services.length} tests available
                      </span>
                    </div>
                    <p className="font-body text-body-md text-text-secondary leading-relaxed mt-4">
                      {activeCategory.description}
                    </p>
                  </div>

                  {/* Service list */}
                  <div className="px-8 lg:px-10 py-5 flex-1">
                    <div className="divide-y divide-border-light">
                      {activeCategory.services.map((service, si) => (
                        <motion.div
                          key={service.name}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.28, delay: si * 0.04, ease: ease.premium }}
                          className="flex items-center justify-between gap-6 py-3"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-sage shrink-0" />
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

                  {/* Footer link */}
                  <div className="px-8 lg:px-10 py-5 border-t border-border-light">
                    <Link
                      href={`/services#${activeCategory.slug}`}
                      className="group inline-flex items-center gap-2 font-body text-body-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200"
                    >
                      Learn more about {activeCategory.category}
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
