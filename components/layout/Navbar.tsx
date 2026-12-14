'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ease } from '@/lib/animations'
import { NAV_LINKS } from '@/lib/constants'

// ─── Component ────────────────────────────────────────────────────────────────

export function Navbar() {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const pathname = usePathname()

  // Detect scroll for navbar style change
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 72)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false) }, [pathname])

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 z-nav',
          'transition-all duration-500',
          scrolled
            ? 'bg-bg-primary/80 backdrop-blur-xl border-b border-border-light shadow-sm'
            : 'bg-transparent'
        )}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: ease.premium }}
      >
        <div className="container-pvgc">
          <div className="flex items-center justify-between h-[var(--nav-height)]">

            {/* ── Brand mark ─────────────────────────────────── */}
            <Link
              href="/"
              className="group flex items-center gap-3 select-none"
              aria-label="PVGC — Home"
            >
              {/* Geometric mark */}
              <div className="relative w-7 h-7">
                <div className="absolute inset-0 border border-text-primary rounded-xs rotate-45 group-hover:rotate-[40deg] transition-transform duration-500" />
                <div className="absolute inset-1 bg-sage rounded-[2px] rotate-45 group-hover:rotate-[50deg] transition-transform duration-500 delay-75" />
              </div>

              {/* Wordmark */}
              <span className="font-heading font-extrabold text-[1.1rem] tracking-[-0.04em] text-text-primary">
                PVGC
              </span>
            </Link>

            {/* ── Desktop nav links ───────────────────────────── */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative px-4 py-2 font-body text-body-sm font-medium',
                    'transition-colors duration-300 rounded-md',
                    'hover:text-text-primary hover:bg-soft',
                    pathname === link.href
                      ? 'text-text-primary'
                      : 'text-text-secondary'
                  )}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-4 right-4 h-px bg-sage"
                      transition={{ duration: 0.4, ease: ease.premium }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* ── Desktop CTA ─────────────────────────────────── */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/register-lab"
                className="btn-secondary text-body-sm"
              >
                Register My Lab
              </Link>
              <Link
                href="/post-project"
                className="btn-primary text-body-sm"
              >
                Post a Project
              </Link>
            </div>

            {/* ── Mobile menu trigger ──────────────────────────── */}
            <button
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-md text-text-secondary hover:text-text-primary hover:bg-soft transition-colors duration-200"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={20} strokeWidth={1.5} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={20} strokeWidth={1.5} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile Menu Overlay ──────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[150] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-bg-primary/95 backdrop-blur-xl"
              onClick={() => setMobileOpen(false)}
            />

            {/* Menu panel */}
            <motion.div
              className="absolute inset-x-0 top-0 bottom-0 flex flex-col pt-[var(--nav-height)] px-6 pb-12"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: ease.premium }}
            >
              <nav className="flex flex-col gap-1 pt-8">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.4, ease: ease.premium }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        'flex items-center justify-between',
                        'py-4 border-b border-border-light',
                        'font-heading font-semibold text-heading-sm',
                        'transition-colors duration-200',
                        pathname === link.href
                          ? 'text-text-primary'
                          : 'text-text-secondary hover:text-text-primary'
                      )}
                    >
                      {link.label}
                      {pathname === link.href && (
                        <span className="w-1.5 h-1.5 rounded-full bg-sage" />
                      )}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Mobile CTA */}
              <motion.div
                className="mt-auto flex flex-col gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5, ease: ease.premium }}
              >
                <Link href="/post-project" className="btn-primary w-full justify-center text-body-md py-4">
                  Post a Project
                </Link>
                <Link href="/register-lab" className="btn-secondary w-full justify-center text-body-sm">
                  Register My Lab
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
