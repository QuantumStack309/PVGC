'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Container, Section, Grid } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/Badge'
import { ease, viewportProps } from '@/lib/animations'
import { LAB_BENEFITS, LAB_REQUIREMENTS, LAB_PRICING } from '@/lib/constants'

export default function ForLaboratoriesContent() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="relative bg-bg-primary overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: [
              'radial-gradient(ellipse 55% 65% at 100% 0%, rgba(168,183,157,0.12) 0%, transparent 60%)',
              'radial-gradient(ellipse 40% 50% at 0% 100%, rgba(231,215,165,0.08) 0%, transparent 55%)',
            ].join(','),
          }}
        />
        <Container className="relative pt-32 pb-20 lg:pt-40 lg:pb-28">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: ease.premium }}>
            <SectionLabel>For Laboratories Worldwide</SectionLabel>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: ease.premium }}
            className="font-heading font-bold text-text-primary leading-[1.04] tracking-[-0.03em] text-balance mt-7 max-w-3xl"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.75rem)' }}
          >
            Get mining project work delivered to your lab.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: ease.premium }}
            className="font-body text-body-lg text-text-secondary leading-relaxed mt-6 max-w-xl"
          >
            PVGC connects you with mine sites actively seeking your
            capabilities — no cold outreach needed. Register once and start
            receiving qualified project leads.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: ease.premium }}
            className="flex flex-col sm:flex-row gap-3 mt-10"
          >
            <Link href="/register-lab" className="btn-primary">
              Register Your Laboratory
              <ArrowRight size={16} />
            </Link>
            <a href="#pricing" className="btn-secondary">
              See pricing
            </a>
          </motion.div>
        </Container>
      </section>

      {/* ── Benefits ───────────────────────────────────────────────── */}
      <Section className="bg-bg-secondary">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportProps} transition={{ duration: 0.7, ease: ease.premium }}>
          <SectionLabel>What you get</SectionLabel>
          <h2 className="font-heading font-bold text-heading-lg text-text-primary tracking-tight mt-5 max-w-xl">
            What you get by joining the network.
          </h2>
        </motion.div>

        <Grid cols={3} gap="lg" className="mt-14">
          {LAB_BENEFITS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportProps}
              transition={{ duration: 0.7, delay: i * 0.08, ease: ease.premium }}
            >
              <Card padding="lg" className="h-full">
                <h3 className="font-heading font-semibold text-heading-sm text-text-primary mb-2 tracking-tight">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                  {item.body}
                </p>
              </Card>
            </motion.div>
          ))}
        </Grid>
      </Section>

      {/* ── Requirements + vetting ─────────────────────────────────── */}
      <Section className="bg-bg-primary">
        <Grid cols={2} gap="xl">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportProps} transition={{ duration: 0.7, ease: ease.premium }}>
            <SectionLabel>Requirements</SectionLabel>
            <h2 className="font-heading font-bold text-heading-md text-text-primary tracking-tight mt-5 mb-6">
              What we look for before a lab joins.
            </h2>
            <ul className="space-y-3">
              {LAB_REQUIREMENTS.map((req) => (
                <li key={req} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-sage-dark mt-0.5 shrink-0" strokeWidth={1.75} />
                  <span className="font-body text-body-sm text-text-secondary leading-relaxed">{req}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportProps} transition={{ duration: 0.7, delay: 0.1, ease: ease.premium }}>
            <Card padding="lg" variant="sage">
              <h3 className="font-heading font-semibold text-heading-sm text-text-primary mb-3 tracking-tight">
                PVGC&rsquo;s Vetting Process
              </h3>
              <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                Every laboratory application is reviewed by PVGC before
                approval — credentials, equipment inventory, and capacity are
                all verified. Approved labs typically hear back within 5
                business days.
              </p>
            </Card>
          </motion.div>
        </Grid>
      </Section>

      {/* ── Pricing ────────────────────────────────────────────────── */}
      <Section id="pricing" className="bg-bg-secondary">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportProps} transition={{ duration: 0.7, ease: ease.premium }}>
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="font-heading font-bold text-heading-lg text-text-primary tracking-tight mt-5 max-w-xl">
            Simple, pay-for-performance pricing.
          </h2>
        </motion.div>

        <Grid cols={3} gap="lg" className="mt-14">
          {LAB_PRICING.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportProps}
              transition={{ duration: 0.6, delay: i * 0.08, ease: ease.premium }}
            >
              <Card padding="lg" className="h-full">
                <p className="font-mono text-label-sm uppercase tracking-widest text-text-muted mb-3">
                  {item.title}
                </p>
                <p className="font-heading font-bold text-heading-sm text-text-primary tracking-tight mb-3">
                  {item.value}
                </p>
                <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                  {item.body}
                </p>
              </Card>
            </motion.div>
          ))}
        </Grid>
      </Section>

      {/* ── CTA ────────────────────────────────────────────────────── */}
      <Section className="bg-bg-primary">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportProps}
          transition={{ duration: 0.7, ease: ease.premium }}
          className="bg-surface border border-border rounded-2xl p-10 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        >
          <div>
            <h2 className="font-heading font-bold text-heading-lg text-text-primary tracking-tight mb-2">
              Register your laboratory.
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed max-w-lg">
              Takes about 10 minutes. PVGC reviews applications within 5 business days.
            </p>
          </div>
          <Link href="/register-lab" className="btn-primary shrink-0">
            Register My Laboratory
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </Section>
    </>
  )
}
