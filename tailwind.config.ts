import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ─── PVGC Design Token Colors ───────────────────────────────────────
      colors: {
        // Backgrounds
        'bg-primary':   '#F7F7F2',
        'bg-secondary': '#ECECE4',
        'surface':      '#FFFFFF',
        'soft':         '#F1F1EA',

        // Text hierarchy
        'text-primary':   '#1F1F1B',
        'text-secondary': '#5C5C55',
        'text-muted':     '#8A8A82',

        // Sage green family
        sage: {
          DEFAULT: '#A8B79D',
          light:   '#BCC8B1',
          dark:    '#7A9475',
          subtle:  '#D6E0D2',
          surface: '#EEF3EC',
        },

        // Warm yellow / gold family
        yellow: {
          DEFAULT: '#E7D7A5',
          light:   '#F0E5BE',
          muted:   '#D4C07A',
          surface: '#F7F2DC',
        },

        // Brown / earth family
        brown: {
          light:   '#B99D7A',
          DEFAULT: '#9E8463',
          dark:    '#7A6248',
          warm:    '#D8C7A4',
          surface: '#F2EBE0',
        },

        // Borders & dividers
        border: {
          DEFAULT: '#DAD9D1',
          light:   '#ECEAE4',
          strong:  '#C4C2BA',
        },
      },

      // ─── Typography ─────────────────────────────────────────────────────
      fontFamily: {
        heading:   ['var(--font-manrope)', 'sans-serif'],
        body:      ['var(--font-inter)', 'sans-serif'],
        mono:      ['var(--font-jetbrains)', 'monospace'],
        sans:      ['var(--font-inter)', 'sans-serif'],
      },

      fontSize: {
        // Display / Hero
        'display-2xl': ['clamp(3rem, 8vw, 7.5rem)',   { lineHeight: '1.02', letterSpacing: '-0.03em' }],
        'display-xl':  ['clamp(2.5rem, 6vw, 5.5rem)', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        'display-lg':  ['clamp(2rem, 4.5vw, 4rem)',   { lineHeight: '1.08', letterSpacing: '-0.02em' }],

        // Headings
        'heading-xl':  ['clamp(1.75rem, 3vw, 3rem)',  { lineHeight: '1.1',  letterSpacing: '-0.018em' }],
        'heading-lg':  ['clamp(1.5rem, 2.5vw, 2.5rem)',{ lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'heading-md':  ['clamp(1.25rem, 2vw, 2rem)',  { lineHeight: '1.2',  letterSpacing: '-0.012em' }],
        'heading-sm':  ['clamp(1.125rem, 1.5vw, 1.5rem)',{ lineHeight: '1.25', letterSpacing: '-0.01em' }],

        // Body
        'body-xl':  ['1.25rem', { lineHeight: '1.75', letterSpacing: '-0.01em' }],
        'body-lg':  ['1.125rem',{ lineHeight: '1.7',  letterSpacing: '-0.008em' }],
        'body-md':  ['1rem',    { lineHeight: '1.65', letterSpacing: '-0.005em' }],
        'body-sm':  ['0.9375rem',{ lineHeight: '1.6', letterSpacing: '0' }],
        'body-xs':  ['0.875rem',{ lineHeight: '1.55', letterSpacing: '0' }],

        // Technical / mono
        'mono-lg':  ['0.9375rem',{ lineHeight: '1.4', letterSpacing: '0.02em' }],
        'mono-md':  ['0.8125rem',{ lineHeight: '1.4', letterSpacing: '0.025em' }],
        'mono-sm':  ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.03em' }],

        // Labels & caps
        'label-lg': ['0.875rem', { lineHeight: '1', letterSpacing: '0.12em' }],
        'label-md': ['0.8125rem',{ lineHeight: '1', letterSpacing: '0.14em' }],
        'label-sm': ['0.75rem',  { lineHeight: '1', letterSpacing: '0.16em' }],
      },

      fontWeight: {
        thin:       '100',
        light:      '300',
        regular:    '400',
        medium:     '500',
        semibold:   '600',
        bold:       '700',
        extrabold:  '800',
      },

      // ─── Spacing system (architectural) ─────────────────────────────────
      spacing: {
        '4.5':  '1.125rem',
        '13':   '3.25rem',
        '15':   '3.75rem',
        '17':   '4.25rem',
        '18':   '4.5rem',
        '22':   '5.5rem',
        '26':   '6.5rem',
        '30':   '7.5rem',
        '34':   '8.5rem',
        '38':   '9.5rem',
        '42':   '10.5rem',
        '46':   '11.5rem',
        '50':   '12.5rem',
        '60':   '15rem',
        '72':   '18rem',
        '80':   '20rem',
        '96':   '24rem',
        '112':  '28rem',
        '128':  '32rem',
        '144':  '36rem',
        '160':  '40rem',
      },

      // ─── Border radius ───────────────────────────────────────────────────
      borderRadius: {
        'xs':   '0.25rem',
        'sm':   '0.5rem',
        DEFAULT:'0.75rem',
        'md':   '1rem',
        'lg':   '1.5rem',
        'xl':   '2rem',
        '2xl':  '2.5rem',
        '3xl':  '3rem',
        '4xl':  '4rem',
        'pill': '9999px',
      },

      // ─── Shadows (warm, soft, premium) ───────────────────────────────────
      boxShadow: {
        'xs':     '0 1px 2px rgba(0,0,0,0.04)',
        'sm':     '0 2px 6px rgba(0,0,0,0.05)',
        DEFAULT:  '0 4px 12px rgba(0,0,0,0.06)',
        'md':     '0 8px 24px rgba(0,0,0,0.07)',
        'lg':     '0 16px 40px rgba(0,0,0,0.08)',
        'xl':     '0 24px 60px rgba(0,0,0,0.10)',
        '2xl':    '0 40px 80px rgba(0,0,0,0.12)',
        'warm':   '0 8px 32px rgba(158,132,99,0.12)',
        'sage':   '0 8px 32px rgba(168,183,157,0.18)',
        'inner':  'inset 0 1px 3px rgba(0,0,0,0.04)',
        'glow-sage': '0 0 40px rgba(168,183,157,0.25)',
        'glow-warm': '0 0 40px rgba(184,157,122,0.20)',
      },

      // ─── Backdrop blur ───────────────────────────────────────────────────
      backdropBlur: {
        'xs':  '2px',
        'sm':  '4px',
        'md':  '8px',
        'lg':  '16px',
        'xl':  '24px',
        '2xl': '40px',
        '3xl': '64px',
      },

      // ─── Breakpoints ─────────────────────────────────────────────────────
      screens: {
        'xs':   '375px',
        'sm':   '640px',
        'md':   '768px',
        'lg':   '1024px',
        'xl':   '1280px',
        '2xl':  '1440px',
        '3xl':  '1680px',
        '4xl':  '1920px',
      },

      // ─── Transitions & animations ────────────────────────────────────────
      transitionDuration: {
        '150':  '150ms',
        '200':  '200ms',
        '300':  '300ms',
        '400':  '400ms',
        '500':  '500ms',
        '600':  '600ms',
        '700':  '700ms',
        '800':  '800ms',
        '1000': '1000ms',
        '1200': '1200ms',
      },

      transitionTimingFunction: {
        'smooth':   'cubic-bezier(0.4, 0, 0.2, 1)',
        'cinematic':'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'premium':  'cubic-bezier(0.16, 1, 0.3, 1)',
        'spring':   'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'expo-in':  'cubic-bezier(0.7, 0, 0.84, 0)',
      },

      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-down': {
          from: { opacity: '0', transform: 'translateY(-24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-left': {
          from: { opacity: '0', transform: 'translateX(-32px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(32px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.96)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
        'shimmer': {
          from: { backgroundPosition: '-200% center' },
          to:   { backgroundPosition: '200% center' },
        },
        'line-grow': {
          from: { scaleX: '0' },
          to:   { scaleX: '1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.7' },
        },
      },

      animation: {
        'fade-in':        'fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-up':        'fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-down':      'fade-down 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        'slide-in-left':  'slide-in-left 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        'slide-in-right': 'slide-in-right 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        'scale-in':       'scale-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'shimmer':        'shimmer 2.5s linear infinite',
        'line-grow':      'line-grow 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        'float':          'float 4s ease-in-out infinite',
        'pulse-soft':     'pulse-soft 3s ease-in-out infinite',
      },

      // ─── Max widths ──────────────────────────────────────────────────────
      maxWidth: {
        'container':    '1280px',
        'container-lg': '1440px',
        'container-xl': '1680px',
        'prose':        '68ch',
        'prose-lg':     '78ch',
      },

      // ─── Z-index ─────────────────────────────────────────────────────────
      zIndex: {
        'below':  '-1',
        'base':   '0',
        'raised': '10',
        'nav':    '100',
        'modal':  '200',
        'toast':  '300',
        'cursor': '9999',
      },
    },
  },
  plugins: [],
}

export default config
