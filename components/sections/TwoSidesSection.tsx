'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Pickaxe, FlaskConical } from 'lucide-react'
import { Section, Grid } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/Badge'
import { ease, viewportProps } from '@/lib/animations'

const sides = [
  {
    icon: Pickaxe,
    title: 'For Mine Sites & Mining Companies',
    bullets: [
      'Post once, get matched — no chasing a dozen labs',
      '24-hour proposal turnaround',
      'Zero guesswork on who’s qualified',
    ],
    cta: { label: 'Post a Project', href: '/post-project' },
    learnMore: '/for-mine-sites',
  },
  {
    icon: FlaskConical,
    title: 'For Laboratories Worldwide',
    bullets: [
      'Leads matched to your exact capabilities',
      'No cold outreach, no bidding blind on RFPs',
      'Register once, appear globally',
    ],
    cta: { label: 'Register My Laboratory', href: '/register-lab' },
    learnMore: '/for-laboratories',
  },
] as const

export function TwoSidesSection() {
  return (
    <Section className="bg-bg-primary">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportProps}
        transition={{ duration: 0.7, ease: ease.premium }}
      >
        <SectionLabel>Two Sides, One Network</SectionLabel>
      </motion.div>

      <Grid cols={2} gap="xl" className="mt-10">
        {sides.map((side, i) => {
          const Icon = side.icon
          return (
            <motion.div
              key={side.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportProps}
              transition={{ duration: 0.75, delay: i * 0.1, ease: ease.premium }}
            >
              <Card padding="xl" className="h-full flex flex-col">
                <div className="w-11 h-11 rounded-xl bg-sage-surface border border-sage-subtle flex items-center justify-center mb-6">
                  <Icon size={19} className="text-sage-dark" strokeWidth={1.75} />
                </div>
                <h3 className="font-heading font-bold text-heading-sm text-text-primary tracking-tight mb-5">
                  {side.title}
                </h3>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {side.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 font-body text-body-sm text-text-secondary leading-relaxed">
                      <span className="block w-1 h-1 rounded-full bg-sage mt-2 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-5">
                  <Link href={side.cta.href} className="btn-primary text-body-sm">
                    {side.cta.label}
                    <ArrowRight size={15} />
                  </Link>
                  <Link href={side.learnMore} className="font-body text-body-sm text-text-muted hover:text-text-primary transition-colors duration-200">
                    Learn more
                  </Link>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </Grid>
    </Section>
  )
}
