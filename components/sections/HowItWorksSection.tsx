'use client'

import { motion } from 'framer-motion'
import { Section, Grid } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/Badge'
import { ease, viewportProps } from '@/lib/animations'
import { HOW_IT_WORKS } from '@/lib/constants'

export function HowItWorksSection() {
  return (
    <Section className="bg-bg-secondary">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportProps}
          transition={{ duration: 0.7, ease: ease.premium }}
        >
          <SectionLabel>How It Works</SectionLabel>
          <h2 className="font-heading font-bold text-heading-lg text-text-primary tracking-tight mt-5 max-w-xl">
            Post. Match. Get Tested.
          </h2>
        </motion.div>

        <Grid cols={3} gap="lg" className="mt-14">
          {HOW_IT_WORKS.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportProps}
              transition={{ duration: 0.7, delay: i * 0.1, ease: ease.premium }}
            >
              <Card padding="lg" className="h-full">
                <span className="font-mono text-mono-sm text-sage-dark">{item.step}</span>
                <h3 className="font-heading font-semibold text-heading-sm text-text-primary mt-4 mb-2 tracking-tight">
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
  )
}
