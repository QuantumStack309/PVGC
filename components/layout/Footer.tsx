import Link from 'next/link'
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'
import { NAV_LINKS, SERVICES_OVERVIEW, CONTACT_INFO, FEATURED_ASTM } from '@/lib/constants'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-bg-primary border-t border-border-light">

      {/* CTA Band */}
      <div className="relative overflow-hidden border-b border-border-light bg-bg-secondary">

        {/* Ambient gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: [
              'radial-gradient(ellipse 70% 80% at 100% 50%, rgba(168,183,157,0.13) 0%, transparent 65%)',
              'radial-gradient(ellipse 50% 60% at 0% 100%, rgba(185,157,122,0.08) 0%, transparent 60%)',
            ].join(','),
          }}
        />

        {/* Ghost PVGC watermark */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 font-heading font-extrabold text-text-primary/[0.03] select-none pointer-events-none leading-none pr-4"
          style={{ fontSize: 'clamp(6rem, 16vw, 14rem)' }}
          aria-hidden
        >
          PVGC
        </div>

        <div className="container-pvgc relative py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">

            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
                  Start a Project
                </span>
                <span className="block w-6 h-px bg-sage" />
              </div>
              <h2
                className="font-heading font-bold text-text-primary leading-[1.08] tracking-[-0.025em] text-balance"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}
              >
                Post a project or join the network —
                either way, we&rsquo;ll connect you.
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/post-project"
                className="inline-flex items-center justify-center gap-2.5 font-body font-medium text-body-md px-7 py-3.5 rounded-full bg-text-primary text-bg-primary hover:bg-brown transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm"
              >
                Post a Project
              </Link>
              <Link
                href="/register-lab"
                className="inline-flex items-center justify-center gap-2.5 font-body font-medium text-body-md px-7 py-3.5 rounded-full bg-transparent text-text-primary border border-border hover:border-sage hover:bg-sage-surface transition-all duration-300 hover:-translate-y-0.5"
              >
                Register a Lab
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="container-pvgc py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 lg:gap-8">

          {/* Brand */}
          <div>
            <Link href="/" className="group inline-flex items-center gap-3 mb-6" aria-label="PVGC">
              <div className="relative w-7 h-7">
                <div className="absolute inset-0 border border-text-primary rounded-[2px] rotate-45" />
                <div className="absolute inset-[3px] bg-sage rounded-[1px] rotate-45" />
              </div>
              <span className="font-heading font-extrabold text-[1.15rem] tracking-[-0.04em] text-text-primary">
                PVGC
              </span>
            </Link>

            <p className="font-body text-body-sm text-text-muted leading-relaxed mb-7 max-w-xs">
              PVGC connects mine sites worldwide with accredited geotechnical
              labs — fast matching, verified quality, global reach.
            </p>

            <div className="space-y-3">
              <a
                href={`mailto:${CONTACT_INFO.projectsEmail}`}
                className="flex items-center gap-2.5 font-body text-body-sm text-text-secondary hover:text-text-primary transition-colors duration-200 group"
              >
                <Mail size={13} className="text-text-muted group-hover:text-sage transition-colors shrink-0" />
                {CONTACT_INFO.projectsEmail}
              </a>
              <a
                href={`mailto:${CONTACT_INFO.labsEmail}`}
                className="flex items-center gap-2.5 font-body text-body-sm text-text-secondary hover:text-text-primary transition-colors duration-200 group"
              >
                <Mail size={13} className="text-text-muted group-hover:text-sage transition-colors shrink-0" />
                {CONTACT_INFO.labsEmail}
              </a>
              {CONTACT_INFO.phones?.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  className="flex items-center gap-2.5 font-body text-body-sm text-text-secondary hover:text-text-primary transition-colors duration-200 group"
                >
                  <Phone size={13} className="text-text-muted group-hover:text-sage transition-colors shrink-0" />
                  {phone}
                </a>
              ))}
              {CONTACT_INFO.address && (
                <div className="flex items-start gap-2.5 font-body text-body-sm text-text-secondary">
                  <MapPin size={13} className="text-text-muted mt-0.5 shrink-0" />
                  <span className="leading-relaxed">{CONTACT_INFO.address}</span>
                </div>
              )}
            </div>
          </div>

          {/* Navigate */}
          <div>
            <p className="font-mono text-label-sm uppercase tracking-widest text-text-muted mb-6">
              Navigate
            </p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 font-body text-body-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={11}
                      className="opacity-0 -translate-x-1 group-hover:opacity-50 group-hover:translate-x-0 transition-all duration-200"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="font-mono text-label-sm uppercase tracking-widest text-text-muted mb-6">
              Services
            </p>
            <ul className="space-y-3">
              {SERVICES_OVERVIEW.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="group inline-flex items-center gap-1.5 font-body text-body-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
                  >
                    {service.name}
                    <ArrowUpRight
                      size={11}
                      className="opacity-0 -translate-x-1 group-hover:opacity-50 group-hover:translate-x-0 transition-all duration-200"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Standards */}
          <div>
            <p className="font-mono text-label-sm uppercase tracking-widest text-text-muted mb-6">
              Standards
            </p>
            <p className="font-body text-body-xs text-text-muted leading-relaxed mb-4">
              All testing performed in strict accordance with current ASTM
              International standards.
            </p>
            <div className="flex flex-wrap gap-1.5 mb-5">
              {FEATURED_ASTM.slice(0, 9).map((std) => (
                <span
                  key={std}
                  className="font-mono text-[0.62rem] text-brown-dark bg-brown-surface border border-brown-warm px-2 py-0.5 rounded-sm"
                >
                  {std}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center font-mono text-mono-sm text-sage-dark bg-sage-surface border border-sage-subtle px-2.5 py-1 rounded-sm">
              ISO 17025 Aligned
            </span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border-light">
        <div className="container-pvgc py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-body-xs text-text-muted">
              © {year} PVGC. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="font-body text-body-xs text-text-muted hover:text-text-secondary transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="font-body text-body-xs text-text-muted hover:text-text-secondary transition-colors duration-200"
              >
                Terms of Use
              </Link>
              <span className="font-mono text-[0.6rem] text-text-muted/50 hidden sm:block">
                ASTM · ISO 17025
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
