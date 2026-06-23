'use client'

import { forwardRef } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ease } from '@/lib/animations'

// ─── Types ────────────────────────────────────────────────────────────────────

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'sage' | 'outline'
type ButtonSize    = 'sm' | 'md' | 'lg' | 'xl'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?:  ButtonVariant
  size?:     ButtonSize
  icon?:     React.ReactNode
  iconRight?: React.ReactNode
  loading?:  boolean
  children?: React.ReactNode
  fullWidth?: boolean
  asChild?:  boolean
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-text-primary text-bg-primary',
    'hover:bg-brown hover:shadow-warm',
    'active:scale-[0.98]',
  ].join(' '),

  secondary: [
    'bg-transparent text-text-primary border border-border',
    'hover:border-text-muted hover:bg-soft',
    'active:scale-[0.98]',
  ].join(' '),

  ghost: [
    'bg-transparent text-text-secondary',
    'hover:text-text-primary hover:bg-soft',
    'active:scale-[0.98]',
  ].join(' '),

  sage: [
    'bg-sage text-text-primary',
    'hover:bg-sage-dark hover:text-surface',
    'shadow-sage hover:shadow-glow-sage',
    'active:scale-[0.98]',
  ].join(' '),

  outline: [
    'bg-transparent text-text-primary border border-border-strong',
    'hover:bg-bg-secondary hover:border-sage',
    'active:scale-[0.98]',
  ].join(' '),
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9  px-5  text-body-xs gap-1.5 rounded-pill',
  md: 'h-11 px-7  text-body-sm gap-2   rounded-pill',
  lg: 'h-13 px-8  text-body-md gap-2.5 rounded-pill',
  xl: 'h-15 px-10 text-body-lg gap-3   rounded-pill',
}

// ─── Component ────────────────────────────────────────────────────────────────

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant   = 'primary',
    size      = 'md',
    icon,
    iconRight,
    loading   = false,
    children,
    className,
    disabled,
    fullWidth = false,
    ...props
  },
  ref
) {
  return (
    <motion.button
      ref={ref}
      className={cn(
        // Base
        'inline-flex items-center justify-center font-body font-medium',
        'select-none cursor-pointer transition-all duration-300',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2',
        'disabled:opacity-40 disabled:pointer-events-none',
        // Variant & size
        variantStyles[variant],
        sizeStyles[size],
        // Full width
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled || loading}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: ease.premium }}
      {...props}
    >
      {/* Left icon */}
      {icon && !loading && (
        <span className="shrink-0 opacity-80">{icon}</span>
      )}

      {/* Loading spinner */}
      {loading && (
        <span className="shrink-0 animate-spin">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="8 26" />
          </svg>
        </span>
      )}

      {/* Label */}
      {children && (
        <span className="tracking-[-0.01em]">{children}</span>
      )}

      {/* Right icon */}
      {iconRight && !loading && (
        <span className="shrink-0 opacity-70">{iconRight}</span>
      )}
    </motion.button>
  )
})

Button.displayName = 'Button'
