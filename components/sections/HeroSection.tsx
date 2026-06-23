'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { ease } from '@/lib/animations'

// ─── DATA ─────────────────────────────────────────────────────────────────────

const soilLayers = [
  { name: 'Surface Fill', depth: '0–2 m',   width: 42,  color: '#D8C7A4', uscs: 'SM'    },
  { name: 'Silty Clay',   depth: '2–8 m',   width: 72,  color: '#BCC8B1', uscs: 'CL'    },
  { name: 'Dense Sand',   depth: '8–15 m',  width: 88,  color: '#E7D7A5', uscs: 'SP-SM' },
  { name: 'Glacial Till', depth: '15–22 m', width: 79,  color: '#A8B79D', uscs: 'GW-GM' },
  { name: 'Bedrock',      depth: '22 m+',   width: 100, color: '#C8BDB0', uscs: 'Rx'    },
] as const

const testParams = [
  { label: 'Test Type',     value: 'CIU Triaxial' },
  { label: "σ'c Confining", value: '100 kPa'      },
  { label: 'Strain Rate',   value: '0.1 %/hr'     },
  { label: 'Standard',      value: 'ASTM D4767'   },
] as const

const headlineLines = [
  { text: 'Precision',   accent: false },
  { text: 'Beneath the', accent: false },
  { text: 'Surface.',    accent: true  },
] as const

const trustBadges = ['D4767', 'D5311', 'D6528', 'D3080', 'D7012']

const stats = [
  { end: 40,  suffix: '+',  label: 'ASTM Standards', sub: 'Fully accredited'       },
  { end: 7,   suffix: '',   label: 'Test Categories', sub: 'Soil, rock & hydraulic' },
  { end: 100, suffix: '%',  label: 'ASTM Compliant',  sub: 'Every test, every time' },
  { end: 24,  suffix: 'hr', label: 'Reporting',       sub: 'Fast-track available'   },
] as const


// ─── ANIMATED COUNTER ─────────────────────────────────────────────────────────

function AnimatedCounter({ end, suffix, delay = 1.3 }: { end: number; suffix: string; delay?: number }) {
  const motionValue = useMotionValue(0)
  const rounded = useTransform(motionValue, (v) => Math.round(v))
  useEffect(() => {
    const t = setTimeout(() => {
      animate(motionValue, end, { duration: 2.2, ease: [0.16, 1, 0.3, 1] })
    }, delay * 1000)
    return () => clearTimeout(t)
  }, [motionValue, end, delay])
  return (
    <span className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  )
}

// ─── SURVEY RINGS ─────────────────────────────────────────────────────────────

function SurveyRings() {
  const ticks = [0,30,60,90,120,150,180,210,240,270,300,330]
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ top: '-14%', right: '-6%', width: '52vw', maxWidth: '680px' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.048 }}
      transition={{ duration: 2.2, delay: 0.5, ease: ease.premium }}
      aria-hidden
    >
      <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        {[280,240,200,160,120,80,40].map((r) => (
          <circle key={r} cx="300" cy="300" r={r} stroke="#1F1F1B" strokeWidth="0.7" />
        ))}
        <line x1="0"   y1="300" x2="600" y2="300" stroke="#1F1F1B" strokeWidth="0.5" />
        <line x1="300" y1="0"   x2="300" y2="600" stroke="#1F1F1B" strokeWidth="0.5" />
        <line x1="85"  y1="85"  x2="515" y2="515" stroke="#1F1F1B" strokeWidth="0.35" />
        <line x1="515" y1="85"  x2="85"  y2="515" stroke="#1F1F1B" strokeWidth="0.35" />
        {ticks.map((deg) => {
          const rad = (deg * Math.PI) / 180
          const x1 = 300 + 272 * Math.cos(rad)
          const y1 = 300 + 272 * Math.sin(rad)
          const x2 = 300 + 281 * Math.cos(rad)
          const y2 = 300 + 281 * Math.sin(rad)
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1F1F1B" strokeWidth="0.8" />
        })}
      </svg>
    </motion.div>
  )
}

// ─── TECHNICAL PANEL ──────────────────────────────────────────────────────────

function TechnicalPanel() {
  return (
    <motion.div
      className="hidden lg:block relative"
      initial={{ opacity: 0, x: 28, y: 10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 1.1, delay: 0.6, ease: ease.premium }}
    >
      <div className="relative bg-surface border border-border rounded-2xl overflow-hidden shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-soft border-b border-border-light">
          <div className="flex items-center gap-2">
            <motion.span
              className="block w-1.5 h-1.5 rounded-full bg-sage"
              animate={{ opacity: [1, 0.35, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="font-mono text-mono-sm text-text-secondary uppercase tracking-[0.1em]">
              Site Investigation
            </span>
          </div>
          <span className="font-mono text-mono-sm text-text-muted">PVGC · Active</span>
        </div>

        {/* Soil profile */}
        <div className="px-5 pt-5 pb-4">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-text-muted mb-3.5">Soil Profile</p>
          <div className="space-y-2.5">
            {soilLayers.map((layer, i) => (
              <div key={layer.name} className="grid grid-cols-[1.9rem_1fr_2.8rem] items-center gap-2">
                <span
                  className="font-mono text-[0.57rem] text-center py-0.5 rounded-sm leading-none"
                  style={{ color: '#5C5C55', backgroundColor: layer.color + '50', border: `1px solid ${layer.color}` }}
                >
                  {layer.uscs}
                </span>
                <div className="h-1.5 bg-bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: layer.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${layer.width}%` }}
                    transition={{ duration: 0.9, delay: 0.85 + i * 0.11, ease: ease.premium }}
                  />
                </div>
                <span className="font-mono text-[0.57rem] text-text-muted text-right">
                  {layer.depth.split('–')[0].trim()}m
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-5 h-px bg-border-light" />

        {/* Test params */}
        <div className="px-5 py-4">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-text-muted mb-3">Test Parameters</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            {testParams.map((p) => (
              <div key={p.label}>
                <p className="font-mono text-[0.57rem] text-text-muted uppercase tracking-wide mb-0.5">{p.label}</p>
                <p className="font-body text-body-xs text-text-primary font-medium">{p.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Progress accent */}
        <div className="h-0.5 w-full bg-border-light">
          <motion.div
            className="h-full bg-gradient-to-r from-sage via-brown-light to-transparent"
            initial={{ width: 0 }}
            animate={{ width: '72%' }}
            transition={{ duration: 1.8, delay: 1.6, ease: ease.premium }}
          />
        </div>
      </div>

      {/* Floating ASTM badge */}
      <motion.div
        className="absolute -bottom-5 -left-7 bg-surface border border-border rounded-xl px-4 py-3 shadow-lg"
        initial={{ opacity: 0, y: 14, x: -6 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 0.7, delay: 1.55, ease: ease.premium }}
      >
        <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-text-muted mb-0.5">Standard</p>
        <p className="font-heading font-semibold text-body-sm text-text-primary tracking-tight">ASTM D4767</p>
      </motion.div>

      {/* Floating CSL badge */}
      <motion.div
        className="absolute -top-5 -right-5 bg-sage-surface border border-sage-subtle rounded-xl px-4 py-3 shadow-sage"
        initial={{ opacity: 0, y: -14, x: 6 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 0.7, delay: 1.75, ease: ease.premium }}
      >
        <p className="font-mono text-mono-sm text-sage-dark font-medium">CSL Certified ✓</p>
      </motion.div>

      {/* Depth line */}
      <motion.div
        className="absolute -left-3 top-10 bottom-10 w-px bg-gradient-to-b from-transparent via-border to-transparent"
        initial={{ scaleY: 0, originY: '0%' }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.9, ease: ease.premium }}
      />
      <motion.div
        className="absolute -left-[13px] top-10 w-1.5 h-1.5 rounded-full border border-border bg-bg-primary"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 1.0 }}
      />
      <motion.div
        className="absolute -left-[13px] bottom-10 w-1.5 h-1.5 rounded-full border border-border bg-bg-primary"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 2.0 }}
      />
    </motion.div>
  )
}

// ─── HERO SECTION ─────────────────────────────────────────────────────────────

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col bg-bg-primary overflow-hidden">

      {/* Ambient mesh */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 65% 55% at 0% 95%, rgba(168,183,157,0.16) 0%, transparent 65%)',
            'radial-gradient(ellipse 55% 65% at 100% 5%, rgba(231,215,165,0.09) 0%, transparent 65%)',
            'radial-gradient(ellipse 45% 40% at 55% 55%, rgba(185,157,122,0.05) 0%, transparent 60%)',
          ].join(', '),
        }}
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(31,31,27,0.065) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Survey rings */}
      <SurveyRings />

      {/* Left accent line */}
      <div
        className="absolute left-6 sm:left-8 lg:left-12 xl:left-16 pointer-events-none"
        style={{ top: 'var(--nav-height)', bottom: 0 }}
        aria-hidden
      >
        <motion.div
          className="w-px h-full bg-gradient-to-b from-transparent via-border-light to-transparent"
          initial={{ scaleY: 0, originY: '0%' }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.8, delay: 0.2, ease: ease.premium }}
        />
      </div>

      {/* Content */}
      <div className="container-pvgc relative z-10 flex-1 flex flex-col">
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_460px] gap-10 xl:gap-20 items-center pt-[calc(var(--nav-height)+4.5rem)] pb-12 lg:pt-[calc(var(--nav-height)+5rem)]">

          {/* LEFT */}
          <div className="flex flex-col justify-center max-w-[640px]">

            {/* Eyebrow */}
            <motion.div
              className="flex items-center gap-3 mb-8 lg:mb-10"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: ease.premium }}
            >
              <div className="relative w-5 h-5 shrink-0">
                <div className="absolute inset-0 border border-text-primary/40 rounded-[1px] rotate-45" />
                <div className="absolute inset-[4px] bg-sage rounded-[1px] rotate-45" />
              </div>
              <span className="font-mono text-label-sm uppercase tracking-[0.2em] text-text-secondary">
                Advanced Geotechnical Laboratory
              </span>
            </motion.div>

            {/* PVGC watermark mark */}
            <motion.div
              className="mb-7 lg:mb-9"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease: ease.premium }}
            >
              <span
                className="font-heading font-extrabold text-text-primary/[0.09] select-none"
                style={{ fontSize: 'clamp(1rem, 1.4vw, 1.15rem)', letterSpacing: '0.24em' }}
              >
                — PVGC
              </span>
            </motion.div>

            {/* Headline — clip reveals */}
            <h1 className="mb-8 lg:mb-10" aria-label="Precision Beneath the Surface.">
              {headlineLines.map((line, i) => (
                <div key={line.text} className="overflow-hidden" style={{ lineHeight: 1.0 }}>
                  <motion.span
                    className="block font-heading font-extrabold tracking-[-0.035em]"
                    style={{
                      fontSize: 'clamp(3rem, 7.5vw, 7rem)',
                      lineHeight: 1.0,
                      color: line.accent ? 'transparent' : '#1F1F1B',
                      background: line.accent
                        ? 'linear-gradient(135deg, #5E8759 0%, #9E8463 55%, #B99D7A 100%)'
                        : undefined,
                      WebkitBackgroundClip: line.accent ? 'text' : undefined,
                      WebkitTextFillColor: line.accent ? 'transparent' : undefined,
                      backgroundClip: line.accent ? 'text' : undefined,
                    }}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.95, delay: 0.35 + i * 0.14, ease: ease.premium }}
                  >
                    {line.text}
                  </motion.span>
                </div>
              ))}
            </h1>

            {/* Body */}
            <motion.p
              className="font-body text-body-xl text-text-secondary leading-[1.68] mb-10 max-w-[500px]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.82, ease: ease.premium }}
            >
              Critical state determination, liquefaction assessment, and advanced
              soil characterization — delivered with ASTM‑grade precision for the
              engineering decisions that matter most.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row items-start gap-3.5 mb-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.96, ease: ease.premium }}
            >
              <Link
                href="/services"
                className="group relative inline-flex items-center gap-2.5 font-body font-semibold text-body-sm px-7 py-3.5 rounded-full bg-text-primary text-bg-primary overflow-hidden hover:-translate-y-0.5 hover:shadow-warm transition-all duration-300"
                style={{ letterSpacing: '-0.01em' }}
              >
                <span
                  className="absolute inset-0 bg-brown translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-[420ms]"
                  style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
                />
                <span className="relative z-10 flex items-center gap-2.5">
                  Explore Services
                  <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform duration-300" />
                </span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 font-body font-medium text-body-sm px-7 py-3.5 rounded-full border border-border text-text-primary hover:border-sage hover:bg-sage-surface hover:-translate-y-0.5 transition-all duration-300"
                style={{ letterSpacing: '-0.01em' }}
              >
                Request a Quote
              </Link>
            </motion.div>

            {/* ASTM trust signal */}
            <motion.div
              className="flex flex-wrap items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <span className="font-mono text-label-sm text-text-muted uppercase tracking-widest mr-1">Standards:</span>
              {trustBadges.map((std, i) => (
                <motion.span
                  key={std}
                  className="font-mono text-mono-sm text-brown-dark bg-brown-surface border border-brown-warm px-2 py-0.5 rounded-sm"
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: 1.15 + i * 0.06, ease: ease.premium }}
                >
                  {std}
                </motion.span>
              ))}
              <motion.span
                className="font-body text-body-xs text-text-muted"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.5 }}
              >
                + 35 more
              </motion.span>
            </motion.div>
          </div>

          {/* RIGHT */}
          <TechnicalPanel />
        </div>
      </div>

      {/* Stats bar */}
      <motion.div
        className="relative z-10 border-t border-border-light"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.0, ease: ease.premium }}
      >
        <motion.div
          className="absolute top-0 left-0 h-px bg-gradient-to-r from-sage/60 via-brown-light/40 to-transparent"
          initial={{ width: 0 }}
          animate={{ width: '55%' }}
          transition={{ duration: 1.5, delay: 1.25, ease: ease.premium }}
        />
        <div className="container-pvgc">
          <div className="flex flex-wrap items-stretch divide-x divide-border-light">
            {stats.map((stat, i) => (
              <div key={stat.label} className="flex-1 min-w-[110px] px-5 py-5 lg:px-7">
                <p
                  className="font-heading font-extrabold text-text-primary leading-none tracking-tight mb-1.5"
                  style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.5rem)' }}
                >
                  <AnimatedCounter end={stat.end} suffix={stat.suffix} delay={1.3 + i * 0.08} />
                </p>
                <p className="font-body text-body-xs text-text-secondary font-medium leading-tight">{stat.label}</p>
                <p className="font-mono text-mono-sm text-text-muted mt-0.5 hidden sm:block">{stat.sub}</p>
              </div>
            ))}
            <div className="hidden lg:flex items-center justify-end gap-2.5 flex-1 px-7 py-5">
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }}
              >
                <ChevronDown size={13} strokeWidth={1.8} className="text-text-muted/60" />
              </motion.div>
              <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-text-muted/60">
                Scroll to explore
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
