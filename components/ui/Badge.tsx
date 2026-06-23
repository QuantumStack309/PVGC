import { cn } from '@/lib/utils'

// ─── Types ────────────────────────────────────────────────────────────────────

type BadgeVariant = 'astm' | 'sage' | 'warm' | 'neutral' | 'outline'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
  dot?: boolean
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const variantStyles: Record<BadgeVariant, string> = {
  // ASTM technical reference — monospace, warm brown
  astm: [
    'font-mono text-mono-sm font-medium',
    'bg-brown-surface text-brown-dark border border-brown-warm',
    'px-2.5 py-1 rounded-xs',
    'tracking-wide',
  ].join(' '),

  // Sage — category label
  sage: [
    'font-body text-body-xs font-medium',
    'bg-sage-surface text-sage-dark border border-sage-subtle',
    'px-3 py-1 rounded-pill',
    'tracking-tight',
  ].join(' '),

  // Warm — highlight/featured
  warm: [
    'font-body text-body-xs font-medium',
    'bg-yellow-surface text-brown border border-yellow',
    'px-3 py-1 rounded-pill',
    'tracking-tight',
  ].join(' '),

  // Neutral — default label
  neutral: [
    'font-body text-body-xs font-medium',
    'bg-bg-secondary text-text-secondary border border-border',
    'px-3 py-1 rounded-pill',
    'tracking-tight',
  ].join(' '),

  // Outline — minimal
  outline: [
    'font-body text-body-xs font-medium',
    'bg-transparent text-text-muted border border-border',
    'px-3 py-1 rounded-pill',
    'tracking-tight',
  ].join(' '),
}

// ─── Component ────────────────────────────────────────────────────────────────

export function Badge({ children, variant = 'neutral', className, dot }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5',
        variantStyles[variant],
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            'block w-1.5 h-1.5 rounded-full shrink-0',
            variant === 'sage'  ? 'bg-sage-dark' :
            variant === 'warm'  ? 'bg-brown-light' :
            variant === 'astm'  ? 'bg-brown' :
            'bg-text-muted'
          )}
        />
      )}
      {children}
    </span>
  )
}

// ─── ASTM Badge (specialised shorthand) ──────────────────────────────────────

interface ASTMBadgeProps {
  standard: string  // e.g. "D4767"
  className?: string
}

export function ASTMBadge({ standard, className }: ASTMBadgeProps) {
  return (
    <Badge variant="astm" className={className}>
      <span className="opacity-50 text-[0.6rem]">ASTM</span>
      <span>{standard}</span>
    </Badge>
  )
}

// ─── Section label (eyebrow) ─────────────────────────────────────────────────

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
  number?: string  // optional "01", "02" prefix
}

export function SectionLabel({ children, className, number }: SectionLabelProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-3',
        className
      )}
    >
      {number && (
        <span className="font-mono text-mono-sm text-text-muted">
          {number}
        </span>
      )}
      <span className="w-6 h-px bg-sage" />
      <span className="font-mono text-label-sm uppercase tracking-widest text-sage-dark font-medium">
        {children}
      </span>
    </div>
  )
}
