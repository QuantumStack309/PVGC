import { cn } from '@/lib/utils'

// ─── Types ────────────────────────────────────────────────────────────────────

type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

interface ContainerProps {
  children: React.ReactNode
  size?: ContainerSize
  className?: string
  as?: keyof JSX.IntrinsicElements
  id?: string
}

// ─── Sizes ────────────────────────────────────────────────────────────────────

const sizeStyles: Record<ContainerSize, string> = {
  sm:   'max-w-3xl',
  md:   'max-w-5xl',
  lg:   'max-w-container',   // 1280px
  xl:   'max-w-container-lg',// 1440px
  full: 'max-w-none',
}

// ─── Container ────────────────────────────────────────────────────────────────

export function Container({
  children,
  size    = 'lg',
  className,
  as: Tag = 'div',
  id,
}: ContainerProps) {
  return (
    // @ts-expect-error — polymorphic tag
    <Tag
      id={id}
      className={cn(
        'w-full mx-auto',
        'px-6 sm:px-8 lg:px-12 xl:px-16',
        sizeStyles[size],
        className
      )}
    >
      {children}
    </Tag>
  )
}

// ─── Section wrapper ─────────────────────────────────────────────────────────

interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
  as?: keyof JSX.IntrinsicElements
  contained?: boolean
  containerSize?: ContainerSize
  fullBleed?: boolean // no horizontal padding
}

export function Section({
  children,
  className,
  id,
  as: Tag = 'section',
  contained = true,
  containerSize = 'lg',
  fullBleed = false,
}: SectionProps) {
  return (
    // @ts-expect-error — polymorphic tag
    <Tag
      id={id}
      className={cn('section-py', className)}
    >
      {contained ? (
        <Container
          size={containerSize}
          className={fullBleed ? 'px-0 sm:px-0 lg:px-0 xl:px-0' : undefined}
        >
          {children}
        </Container>
      ) : (
        children
      )}
    </Tag>
  )
}

// ─── Grid helpers ─────────────────────────────────────────────────────────────

interface GridProps {
  children: React.ReactNode
  cols?: 1 | 2 | 3 | 4 | 5 | 6
  gap?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const colStyles: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
  6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
}

const gapStyles: Record<string, string> = {
  sm: 'gap-4',
  md: 'gap-6 lg:gap-8',
  lg: 'gap-8 lg:gap-10',
  xl: 'gap-10 lg:gap-14',
}

export function Grid({ children, cols = 3, gap = 'md', className }: GridProps) {
  return (
    <div
      className={cn(
        'grid',
        colStyles[cols],
        gapStyles[gap],
        className
      )}
    >
      {children}
    </div>
  )
}
