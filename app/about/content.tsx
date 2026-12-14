'use client'

import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Layers, Maximize2, Settings, BadgeCheck, FileText, Headphones } from 'lucide-react'
import { ease, viewportProps, staggerContainer, fadeUp } from '@/lib/animations'

// ─── Data ─────────────────────────────────────────────────────────────────────

const aboutStats = [
  { end: 40, suffix: '+', label: 'ASTM Standards', sub: 'Fully accredited' },
  { end: 7,  suffix: '',  label: 'Test Categories', sub: 'Soil, rock & hydraulic' },
  { end: 15, suffix: '+', label: 'Years Expertise', sub: 'Senior professionals' },
  { end: 24, suffix: 'hr', label: 'Report Turnaround', sub: 'Fast-track available' },
]

const values = [
  {
    title: 'Precision',
    body: 'Every test performed to the letter of current ASTM standards, with calibrated equipment and rigorous QC — because decisions built on our data must be defensible.',
  },
  {
    title: 'Integrity',
    body: 'We report what the data says, not what clients hope to hear. Our independence and technical honesty protect both our clients and the public who rely on their designs.',
  },
  {
    title: 'Innovation',
    body: 'Custom apparatus, large-scale equipment, and advanced test protocols developed to solve problems that standard commercial laboratories cannot address.',
  },
  {
    title: 'Partnership',
    body: 'Direct access to senior geotechnical professionals throughout your project — from proposal through final data package. No junior staff handoffs.',
  },
]

const expertiseAreas = [
  {
    icon: <Layers size={20} strokeWidth={1.4} />,
    title: 'Tailings & Critical State',
    body: 'Deep specialization in tailings characterization, CSL determination, and monotonic/cyclic behavior assessment for tailings storage facility design and review.',
  },
  {
    icon: <Maximize2 size={20} strokeWidth={1.4} />,
    title: 'Large-Scale Capability',
    body: 'Large-scale triaxial and direct shear apparatus to test coarse-grained materials and rockfill that exceed the limitations of standard commercial equipment.',
  },
  {
    icon: <Settings size={20} strokeWidth={1.4} />,
    title: 'Custom Apparatus Design',
    body: 'Purpose-built testing apparatus for unique applications — including custom rock discontinuity direct shear systems with precision measurement beyond commercial specifications.',
  },
]

// ─── Animated stat ────────────────────────────────────────────────────────────

function AnimatedStat({ end, suffix, delay = 0 }: { end: number; suffix: string; delay?: number }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  useEffect(() => {
    if (!inView) return
    const ctrl = animate(count, end, { duration: 1.8, delay, ease: [0.16, 1, 0.3, 1] })
    return ctrl.stop
  }, [inView, count, end, delay])

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>{suffix}
    </span>
  )
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function AboutContent() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative bg-bg-primary overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: [
              'radial-gradient(ellipse 55% 70% at 100% 0%, rgba(168,183,157,0.13) 0%, transparent 60%)',
              'radial-gradient(ellipse 40% 50% at 0% 100%, rgba(231,215,165,0.09) 0%, transparent 55%)',
            ].join(','),
          }}
        />
        <div className="container-pvgc pt-32 pb-20 lg:pt-40 lg:pb-28 relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: ease.premium }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="block w-6 h-px bg-sage" />
            <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
              About PVGC
            </span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 items-end">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: ease.premium }}
              className="font-heading font-bold text-text-primary leading-[1.04] tracking-[-0.03em] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
            >
              Where precision testing meets engineering intelligence.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: ease.premium }}
            >
              <p className="font-body text-body-lg text-text-secondary leading-relaxed mb-5">
                PVGC started as a specialist advanced geotechnical laboratory,
                built around one principle: that engineering decisions deserve
                better data than most laboratories can provide.
              </p>
              <p className="font-body text-body-md text-text-muted leading-relaxed">
                That same standard is now what we look for in every laboratory
                we bring into the PVGC network. Having run our own lab to
                institutional-level precision gives us the credibility — and
                the technical eye — to vet other laboratories on behalf of
                mine sites worldwide.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stat wall ─────────────────────────────────────────────── */}
      <section className="bg-bg-secondary">
        <div className="container-pvgc py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
            className="grid grid-cols-2 lg:grid-cols-4 border border-border-light rounded-2xl overflow-hidden"
          >
            {aboutStats.map((stat, i) => (
              <div
                key={stat.label}
                className="group relative px-7 py-9 lg:px-8 lg:py-11 border-r border-b lg:border-b-0 [&:nth-child(2)]:border-b-0 last:border-r-0 border-border-light bg-surface hover:bg-sage-surface transition-colors duration-400"
              >
                <p
                  className="font-heading font-extrabold text-text-primary leading-none tracking-tight mb-2"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)' }}
                >
                  <AnimatedStat end={stat.end} suffix={stat.suffix} delay={0.3 + i * 0.1} />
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
        </div>
      </section>

      {/* ── Mission ───────────────────────────────────────────────── */}
      <section className="bg-bg-primary">
        <div className="container-pvgc section-py">
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12 lg:gap-20 items-start">

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportProps}
              transition={{ duration: 0.8, ease: ease.premium }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                  Our Mission
                </span>
                <span className="block w-6 h-px bg-sage" />
              </div>
              <blockquote
                className="font-heading font-semibold text-text-primary leading-[1.18] tracking-tight"
                style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.25rem)' }}
              >
                "To deliver institutional-level geotechnical research capability
                with the responsiveness and precision of a dedicated specialist
                laboratory."
              </blockquote>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportProps}
              transition={{ duration: 0.8, delay: 0.15, ease: ease.premium }}
              className="space-y-5"
            >
              <p className="font-body text-body-lg text-text-secondary leading-relaxed">
                PVGC was founded by senior geotechnical engineers who recognized a gap
                in the market: the testing programs demanded by modern mine design,
                infrastructure engineering, and environmental work required capabilities
                that most commercial laboratories simply didn't offer.
              </p>
              <p className="font-body text-body-md text-text-muted leading-relaxed">
                Today, our laboratory houses large-scale triaxial equipment, custom-designed
                direct shear apparatus for rock discontinuities, and advanced unsaturated
                soils testing capability — alongside a complete suite of standard ASTM
                testing methods. The result is a laboratory where any geotechnical testing
                need can be met at the highest standard of quality.
              </p>
              <p className="font-body text-body-md text-text-muted leading-relaxed">
                Our team consists entirely of senior geotechnical professionals. Every
                project is supported by engineers who understand not just how to run the
                tests, but how the data will be used — and what defensibility of that
                data means for the people who depend on the structures we help design.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Vetting Process ───────────────────────────────────────── */}
      <section className="bg-bg-secondary">
        <div className="container-pvgc section-py">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.7, ease: ease.premium }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
              Our Vetting Process
            </span>
            <span className="block w-6 h-px bg-sage" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.7, delay: 0.05, ease: ease.premium }}
            className="font-heading font-bold text-heading-lg text-text-primary tracking-tight mb-14 max-w-xl"
          >
            How we evaluate every lab before they join.
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-10">
            {[
              { step: '01', title: 'Credential Review', body: 'We verify ISO 17025 accreditation status, ASTM compliance declarations, and business standing before any lab is considered.' },
              { step: '02', title: 'Capability Verification', body: 'Equipment inventory, test capabilities, and stated capacity are cross-checked against the categories a lab wants to serve.' },
              { step: '03', title: 'Ongoing Quality Tracking', body: 'Once approved, PVGC monitors project outcomes and mine-site feedback to keep the network held to a consistent standard.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportProps}
                transition={{ duration: 0.7, delay: i * 0.08, ease: ease.premium }}
              >
                <span className="font-mono text-mono-sm text-sage-dark">{item.step}</span>
                <h3 className="font-heading font-semibold text-heading-sm text-text-primary mt-4 mb-2 tracking-tight">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────── */}
      <section className="bg-bg-primary">
        <div className="container-pvgc section-py">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              { quote: 'We posted our triaxial testing brief on a Monday and had three qualified lab proposals by Wednesday. That would have taken weeks doing outreach ourselves.', role: 'Geotechnical Manager', org: 'Mine Site — British Columbia, Canada' },
              { quote: 'PVGC sends us project leads that actually match our equipment and accreditations. No more cold-bidding on RFPs that were never a fit.', role: 'Laboratory Director', org: 'Registered Network Laboratory' },
            ].map((t, i) => (
              <motion.div
                key={t.role}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportProps}
                transition={{ duration: 0.7, delay: i * 0.1, ease: ease.premium }}
                className="bg-surface border border-border rounded-2xl p-8 lg:p-10"
              >
                <p className="font-heading font-medium text-heading-sm text-text-primary leading-snug tracking-tight mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="font-body text-body-sm text-text-secondary">{t.role}</p>
                <p className="font-body text-body-xs text-text-muted">{t.org}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Expertise ─────────────────────────────────────────────── */}
      <section className="bg-bg-secondary">
        <div className="container-pvgc section-py">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
            className="mb-14"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                Core Expertise
              </span>
              <span className="block w-6 h-px bg-sage" />
            </div>
            <h2
              className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.028em] max-w-xl"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              Capabilities built for the hardest problems.
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportProps}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {expertiseAreas.map((area) => (
              <motion.div
                key={area.title}
                variants={fadeUp}
                className="group bg-surface border border-border-light rounded-2xl p-8 hover:border-sage hover:shadow-sage transition-all duration-400 relative overflow-hidden"
              >
                <div className="w-10 h-10 rounded-lg bg-bg-secondary group-hover:bg-sage-surface border border-border group-hover:border-sage-subtle flex items-center justify-center text-text-muted group-hover:text-sage-dark transition-all duration-300 mb-6">
                  {area.icon}
                </div>
                <h3 className="font-heading font-semibold text-heading-sm text-text-primary mb-3 tracking-tight">
                  {area.title}
                </h3>
                <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                  {area.body}
                </p>
                <div className="absolute bottom-0 left-6 right-6 h-px bg-sage origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────────────── */}
      <section className="bg-bg-primary">
        <div className="container-pvgc section-py">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportProps}
              transition={{ duration: 0.8, ease: ease.premium }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                  Our Values
                </span>
                <span className="block w-6 h-px bg-sage" />
              </div>
              <h2
                className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.028em]"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
              >
                How we operate, every day.
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportProps}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {values.map((v, i) => (
                <motion.div key={v.title} variants={fadeUp} className="group">
                  <span className="font-mono text-mono-sm text-text-muted tracking-widest block mb-4">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="w-8 h-px bg-sage mb-4 group-hover:w-12 transition-all duration-500" />
                  <h3 className="font-heading font-semibold text-body-lg text-text-primary mb-2 tracking-tight">
                    {v.title}
                  </h3>
                  <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                    {v.body}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="bg-bg-secondary">
        <div className="container-pvgc section-py">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportProps}
            transition={{ duration: 0.8, ease: ease.premium }}
            className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 p-8 lg:p-12 bg-surface border border-border rounded-2xl"
          >
            <div className="max-w-lg">
              <p className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark mb-3">
                Work with Us
              </p>
              <h2
                className="font-heading font-bold text-text-primary leading-tight tracking-tight"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
              >
                Ready to bring PVGC precision to your next project?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/post-project"
                className="inline-flex items-center gap-2.5 font-body font-medium text-body-md px-7 py-3.5 rounded-full bg-text-primary text-bg-primary hover:bg-brown transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm"
              >
                Post a Project
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/register-lab"
                className="inline-flex items-center gap-2.5 font-body font-medium text-body-md px-7 py-3.5 rounded-full border border-border hover:border-sage hover:bg-sage-surface transition-all duration-300 text-text-primary"
              >
                Register a Lab
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
