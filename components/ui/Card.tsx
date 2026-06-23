'use client'

import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ease } from '@/lib/animations'

// ─── Types ────────────────────────────────────────────────────────────────────

type CardVariant = 'default' | 'glass' | 'bordered' | 'elevated' | 'sage' | 'warm'

interface CardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  variant?:   CardVariant
  hoverable?: boolean
  children:   React.ReactNode
  padding?:   'none' | 'sm' | 'md' | 'lg' | 'xl'
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const variantStyles: Record<CardVariant, string> = {
  default: [
    'bg-surface border border-border',
    'shadow-sm',
  ].join(' '),

  glass: [
    'glass-surface',
    'shadow-md',
  ].join(' '),

  bordered: [
    'bg-surface border border-border-light',
  ].join(' '),

  elevated: [
    'bg-surface border border-border-light',
    'shadow-lg',
  ].join(' '),

  sage: [
    'bg-sage-surface border border-sage-subtle',
    'shadow-sage',
  ].join(' '),

  warm: [
    'bg-brown-surface border border-brown-warm',
    'shadow-warm',
  ].join(' '),
}

const paddingStyles = {
  none: '',
  sm:   'p-4',
  md:   'p-6 lg:p-8',
  lg:   'p-8 lg:p-10',
  xl:   'p-10 lg:p-12',
}

// ─── Component ────────────────────────────────────────────────────────────────

export function Card({
  variant   = 'default',
  hoverable = false,
  children,
  className,
  padding   = 'md',
  ...props
}: CardProps) {
  return (
    <motion.div
      className={cn(
        'rounded-xl overflow-hidden',
        variantStyles[variant],
        paddingStyles[padding],
        hoverable && 'cursor-pointer',
        className
      )}
      whileHover={
        hoverable
          ? {
              y: -4,
              transition: { duration: 0.3, ease: ease.premium },
            }
          : undefined
      }
      {...props}
    >
      {children}
    </motion.div>
  )
}

// ─── Service Card ─────────────────────────────────────────────────────────────

interface ServiceCardProps {
  category:    string
  title:       string
  description: string
  services:    string[]
  astmRefs?:   string[]
  index?:      number
  className?:  string
}

export function ServiceCard({
  category,
  title,
  description,
  services,
  astmRefs = [],
  index    = 0,
  className,
}: ServiceCardProps) {
  return (
    <motion.div
      className={cn(
        'group relative',
        'bg-surface border border-border-light rounded-2xl',
        'p-8 lg:p-10',
        'hover:border-sage hover:shadow-sage',
        'transition-all duration-500',
        className
      )}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px 0px' }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: ease.premium,
      }}
      whileHover={{ y: -4 }}
    >
      {/* Category label */}
      <p className="font-mono text-mono-sm text-sage-dark uppercase tracking-widest mb-4">
        {category}
      </p>

      {/* Title */}
      <h3 className="font-heading font-semibold text-heading-sm text-text-primary mb-3 group-hover:text-brown transition-colors duration-300">
        {title}
      </h3>

      {/* Description */}
      <p className="font-body text-body-sm text-text-secondary leading-relaxed mb-6">
        {description}
      </p>

      {/* Service list */}
      <ul className="space-y-2 mb-6">
        {services.map((service, i) => (
          <li
            key={i}
            className="flex items-start gap-2.5 font-body text-body-xs text-text-secondary"
          >
            <span className="mt-1.5 w-1 h-1 rounded-full bg-sage shrink-0" />
            {service}
          </li>
        ))}
      </ul>

      {/* ASTM badges */}
      {astmRefs.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border-light">
          {astmRefs.map((ref) => (
            <span
              key={ref}
              className="font-mono text-mono-sm text-brown-dark bg-brown-surface border border-brown-warm px-2 py-0.5 rounded-xs"
            >
              {ref}
            </span>
          ))}
        </div>
      )}

      {/* Hover accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-sage via-brown-light to-transparent rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  )
}
