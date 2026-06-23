'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { ease } from '@/lib/animations'

export default function NotFound() {
  return (
    <section className="relative min-h-[calc(100vh-72px)] bg-bg-primary flex items-center overflow-hidden">

      {/* Engineering dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle, #5C5C55 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 60% 70% at 80% 30%, rgba(168,183,157,0.09) 0%, transparent 60%)',
            'radial-gradient(ellipse 40% 50% at 10% 80%, rgba(185,157,122,0.06) 0%, transparent 55%)',
          ].join(','),
        }}
      />

      {/* Ghost 404 watermark */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 font-heading font-extrabold text-text-primary/[0.025] select-none pointer-events-none leading-none pr-6"
        style={{ fontSize: 'clamp(10rem, 30vw, 24rem)' }}
        aria-hidden
      >
        404
      </div>

      <div className="container-pvgc relative py-24 lg:py-32">
        <div className="max-w-2xl">

          {/* PVGC mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: ease.premium }}
            className="mb-10"
          >
            <Link href="/" className="inline-flex items-center gap-3 group" aria-label="PVGC Home">
              <div className="relative w-7 h-7">
                <div className="absolute inset-0 border border-text-primary rounded-[2px] rotate-45 group-hover:border-sage transition-colors duration-300" />
                <div className="absolute inset-[3px] bg-sage rounded-[1px] rotate-45" />
              </div>
              <span className="font-heading font-extrabold text-[1.1rem] tracking-[-0.04em] text-text-primary group-hover:text-text-secondary transition-colors duration-300">
                PVGC
              </span>
            </Link>
          </motion.div>

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: ease.premium }}
            className="flex items-center gap-3 mb-7"
          >
            <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
              Error 404
            </span>
            <span className="block w-6 h-px bg-sage" />
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: ease.premium }}
            className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.03em] mb-6"
            style={{ fontSize: 'clamp(2.75rem, 5.5vw, 4.5rem)' }}
          >
            Page not found.
          </motion.h1>

          {/* Body */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: ease.premium }}
            className="font-body text-body-lg text-text-secondary leading-relaxed mb-10 max-w-md"
          >
            The page you&apos;re looking for doesn&apos;t exist or may have been moved.
            Return home or explore our precision testing services.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: ease.premium }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2.5 font-body font-medium text-body-md px-7 py-3.5 rounded-full bg-text-primary text-bg-primary hover:bg-brown transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm"
            >
              <ArrowLeft size={15} />
              Back to Home
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2.5 font-body font-medium text-body-md px-7 py-3.5 rounded-full bg-transparent text-text-primary border border-border hover:border-sage hover:bg-sage-surface transition-all duration-300 hover:-translate-y-0.5"
            >
              View Services
              <ArrowUpRight size={15} />
            </Link>
          </motion.div>

          {/* Divider + quick links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-16 pt-10 border-t border-border-light"
          >
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <p className="font-mono text-mono-sm text-text-muted uppercase tracking-widest shrink-0">
                Quick links
              </p>
              {[
                { href: '/about',      label: 'About'      },
                { href: '/industries', label: 'Industries' },
                { href: '/projects',   label: 'Projects'   },
                { href: '/contact',    label: 'Contact'    },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group inline-flex items-center gap-1.5 font-body text-body-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
                >
                  {link.label}
                  <ArrowUpRight
                    size={11}
                    className="opacity-0 -translate-x-0.5 group-hover:opacity-50 group-hover:translate-x-0 transition-all duration-200"
                  />
                </Link>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
