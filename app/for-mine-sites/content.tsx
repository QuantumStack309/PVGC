'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Award, ClipboardCheck } from 'lucide-react'
import { Container, Section, Grid } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/Badge'
import { ease, viewportProps } from '@/lib/animations'
import { MINE_SITE_STEPS, MINE_SITE_SECTORS, MINE_SITE_TRUST } from '@/lib/constants'

const trustIcons = [ShieldCheck, Award, ClipboardCheck]

export default function ForMineSitesContent() {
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
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: ease.premium }}
          >
            <SectionLabel>For Mine Sites &amp; Mining Companies</SectionLabel>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: ease.premium }}
            className="font-heading font-bold text-text-primary leading-[1.04] tracking-[-0.03em] text-balance mt-7 max-w-3xl"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.75rem)' }}
          >
            Find the right lab for your mine site — fast.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: ease.premium }}
            className="font-body text-body-lg text-text-secondary leading-relaxed mt-6 max-w-xl"
          >
            Stop emailing 10 labs and waiting weeks. Post your project once and
            get matched with qualified, accredited geotechnical labs within 24 hours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: ease.premium }}
            className="flex flex-col sm:flex-row gap-3 mt-10"
          >
            <Link href="/post-project" className="btn-primary">
              Post Your First Project — Free
              <ArrowRight size={16} />
            </Link>
            <a href="#how-it-works" className="btn-secondary">
              See how it works
            </a>
          </motion.div>
        </Container>
      </section>

      {/* ── How it works ───────────────────────────────────────────── */}
      <Section id="how-it-works" className="bg-bg-secondary">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportProps} transition={{ duration: 0.7, ease: ease.premium }}>
          <SectionLabel>How it works</SectionLabel>
          <h2 className="font-heading font-bold text-heading-lg text-text-primary tracking-tight mt-5 max-w-xl">
            Post brief → Receive proposals → Select &amp; start.
          </h2>
        </motion.div>

        <Grid cols={3} gap="lg" className="mt-14">
          {MINE_SITE_STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportProps}
              transition={{ duration: 0.7, delay: i * 0.08, ease: ease.premium }}
            >
              <Card padding="lg" className="h-full">
                <span className="font-mono text-mono-sm text-sage-dark">{step.step}</span>
                <h3 className="font-heading font-semibold text-heading-sm text-text-primary mt-4 mb-2 tracking-tight">
                  {step.title}
                </h3>
                <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                  {step.body}
                </p>
              </Card>
            </motion.div>
          ))}
        </Grid>
      </Section>

      {/* ── Sectors we cover ───────────────────────────────────────── */}
      <Section className="bg-bg-primary">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportProps} transition={{ duration: 0.7, ease: ease.premium }}>
          <SectionLabel>Sectors we cover</SectionLabel>
          <h2 className="font-heading font-bold text-heading-lg text-text-primary tracking-tight mt-5 max-w-xl">
            Tailings, exploration, open-pit, underground.
          </h2>
        </motion.div>

        <Grid cols={4} gap="md" className="mt-14">
          {MINE_SITE_SECTORS.map((sector, i) => (
            <motion.div
              key={sector.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportProps}
              transition={{ duration: 0.6, delay: i * 0.06, ease: ease.premium }}
            >
              <Card padding="md" className="h-full">
                <h3 className="font-heading font-semibold text-body-lg text-text-primary mb-2 tracking-tight">
                  {sector.name}
                </h3>
                <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                  {sector.body}
                </p>
              </Card>
            </motion.div>
          ))}
        </Grid>
      </Section>

      {/* ── Trust ──────────────────────────────────────────────────── */}
      <Section className="bg-bg-secondary">
        <Grid cols={3} gap="lg">
          {MINE_SITE_TRUST.map((item, i) => {
            const Icon = trustIcons[i % trustIcons.length]
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportProps}
                transition={{ duration: 0.6, delay: i * 0.08, ease: ease.premium }}
                className="flex gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-sage-surface border border-sage-subtle flex items-center justify-center shrink-0">
                  <Icon size={17} className="text-sage-dark" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-body-lg text-text-primary mb-1.5 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </motion.div>
            )
          })}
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
              Post your first project — free.
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed max-w-lg">
              No cost to post. PVGC only earns a fee when you award the project
              to a lab in the network.
            </p>
          </div>
          <Link href="/post-project" className="btn-primary shrink-0">
            Post Your Project
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </Section>
    </>
  )
}
