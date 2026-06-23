'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ease, viewportProps } from '@/lib/animations'

// ─── Equipment data ────────────────────────────────────────────────────────────

type Equipment = {
  src: string
  name: string
  category: string
  featured?: boolean
}

const EQUIPMENT: Equipment[] = [
  { src: 'large-triaxial-system-with-frame', name: 'Large Triaxial System', category: 'Strength & Stiffness', featured: true },
  { src: 'triaxial-testing-system',          name: 'Triaxial Testing System',      category: 'Strength & Stiffness' },
  { src: 'direct-shear-testing-system',      name: 'Direct Shear System',          category: 'Strength & Stiffness' },
  { src: 'large-direct-shear-box-system',    name: 'Large Direct Shear Box',       category: 'Strength & Stiffness' },
  { src: 'resonant-column-system',           name: 'Resonant Column System',       category: 'Strength & Stiffness' },
  { src: '1d-consolidation-apparatus',       name: '1-D Consolidation Apparatus',  category: '1-D Consolidation' },
  { src: 'large-oedometer-system',           name: 'Large Oedometer System',       category: '1-D Consolidation' },
  { src: 'flexible-wall-permeameter',        name: 'Flexible Wall Permeameter',    category: 'Hydraulic Conductivity' },
  { src: 'filter-testing-sandcastle',        name: 'Filter Testing (Sandcastle)',  category: 'Filter Testing' },
  { src: 'rapid-rock-triaxial-rtr2000',      name: 'Rapid Rock Triaxial (RTR-2000)', category: 'Rock Testing' },
  { src: 'moisture-content-balance',         name: 'Moisture Content Balance',     category: 'Index Testing' },
  { src: 'grain-size-analysis',              name: 'Grain Size Analysis',          category: 'Index Testing' },
  { src: 'atterberg-limits',                 name: 'Atterberg Limits',             category: 'Index Testing' },
  { src: 'specific-gravity',                 name: 'Specific Gravity',             category: 'Index Testing' },
  { src: 'proctor-compaction',               name: 'Proctor Compaction',          category: 'Index Testing' },
  { src: 'max-min-density',                  name: 'Max / Min Density',            category: 'Index Testing' },
]

// ─── Card ──────────────────────────────────────────────────────────────────────

function EquipmentCard({ item, index }: { item: Equipment; index: number }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportProps}
      transition={{ duration: 0.6, ease: ease.premium, delay: (index % 4) * 0.06 }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border-light bg-surface transition-all duration-300 hover:border-border hover:shadow-warm hover:-translate-y-0.5"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-white">
        <Image
          src={`/equipment/${item.src}.webp`}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-5 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <figcaption className="flex flex-col gap-1 border-t border-border-light px-4 py-3.5">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-sage-dark">
          {item.category}
        </span>
        <span className="font-body text-body-sm font-medium text-text-primary leading-snug">
          {item.name}
        </span>
      </figcaption>
    </motion.figure>
  )
}

// ─── Section ───────────────────────────────────────────────────────────────────

export function EquipmentGallery() {
  return (
    <section id="equipment" className="scroll-mt-32 bg-bg-secondary">
      <div className="container-pvgc section-py">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-end mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                Laboratory Equipment
              </span>
              <span className="block w-6 h-px bg-sage" />
            </div>
            <h2
              className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.028em]"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
            >
              The instruments<br />
              <span className="text-text-muted font-medium">behind every result.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-body-sm text-text-muted max-w-xs lg:text-right"
          >
            Standard and large-scale apparatus spanning strength, consolidation,
            permeability, rock, and index testing.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
          {EQUIPMENT.map((item, index) => (
            <EquipmentCard key={item.src} item={item} index={index} />
          ))}
        </div>

      </div>
    </section>
  )
}
