'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { ease, viewportProps } from '@/lib/animations'
import { CONTACT_INFO } from '@/lib/constants'

// ─── Component ────────────────────────────────────────────────────────────────

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-bg-primary">

      {/* ── Ambient background ───────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 70% 60% at 15% 50%, rgba(168,183,157,0.18) 0%, transparent 65%),
            radial-gradient(ellipse 60% 70% at 85% 50%, rgba(231,215,165,0.12) 0%, transparent 65%),
            radial-gradient(ellipse 50% 50% at 50% 100%, rgba(185,157,122,0.09) 0%, transparent 60%)
          `,
        }}
      />

      <div className="container-pvgc section-py relative z-10">

        {/* ── Inner card ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportProps}
          transition={{ duration: 0.9, ease: ease.premium }}
          className="relative bg-surface border border-border rounded-3xl px-8 py-14 lg:px-16 lg:py-20 overflow-hidden"
        >
          {/* Inner ambient */}
          <div
            className="absolute inset-0 pointer-events-none opacity-60"
            style={{
              backgroundImage: `radial-gradient(ellipse 60% 80% at 80% 20%, rgba(168,183,157,0.12) 0%, transparent 60%)`,
            }}
          />

          {/* Content */}
          <div className="relative z-10 max-w-3xl">

            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-8">
              <span className="block w-6 h-px bg-sage" />
              <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                Start a Project
              </span>
            </div>

            {/* Headline */}
            <h2
              className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.028em] mb-6 text-balance"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)' }}
            >
              Ready for precision testing<br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #7A9475 0%, #9E8463 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                on your next project?
              </span>
            </h2>

            {/* Body */}
            <p className="font-body text-body-lg text-text-secondary leading-relaxed mb-10 max-w-xl">
              Submit a testing inquiry and our team will provide a detailed scope,
              timeline, and cost estimate — typically within 24 hours.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start gap-4 mb-12">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 font-body font-medium text-body-md px-8 py-4 rounded-full bg-text-primary text-bg-primary hover:bg-brown transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm"
              >
                Request a Quote
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2.5 font-body font-medium text-body-md px-8 py-4 rounded-full bg-transparent text-text-primary border border-border hover:border-sage hover:bg-sage-surface transition-all duration-300 hover:-translate-y-0.5"
              >
                View Services
              </Link>
            </div>

            {/* Direct contact */}
            <div className="flex flex-wrap items-center gap-6 pt-8 border-t border-border-light">
              <span className="font-body text-body-xs text-text-muted">Or reach us directly:</span>
              {CONTACT_INFO.email && (
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="group flex items-center gap-2 font-body text-body-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
                >
                  <Mail size={14} className="text-text-muted group-hover:text-sage-dark transition-colors" />
                  {CONTACT_INFO.email}
                </a>
              )}
              {CONTACT_INFO.phones?.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  className="group flex items-center gap-2 font-body text-body-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
                >
                  <Phone size={14} className="text-text-muted group-hover:text-sage-dark transition-colors" />
                  {phone}
                </a>
              ))}
            </div>
          </div>

          {/* Decorative corner element */}
          <div className="absolute right-10 top-10 hidden lg:block opacity-[0.06]">
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="96" stroke="#1F1F1B" strokeWidth="1" />
              <circle cx="100" cy="100" r="72" stroke="#1F1F1B" strokeWidth="1" />
              <circle cx="100" cy="100" r="48" stroke="#1F1F1B" strokeWidth="1" />
              <circle cx="100" cy="100" r="24" stroke="#1F1F1B" strokeWidth="1" />
              <line x1="4" y1="100" x2="196" y2="100" stroke="#1F1F1B" strokeWidth="1" />
              <line x1="100" y1="4" x2="100" y2="196" stroke="#1F1F1B" strokeWidth="1" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
