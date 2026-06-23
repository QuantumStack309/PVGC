import type { Metadata, Viewport } from 'next'
import { Manrope, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { LenisProvider } from '@/components/layout/LenisProvider'
import { PageTransition } from '@/components/layout/PageTransition'

// ─── Font Configuration ───────────────────────────────────────────────────────

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
  preload: true,
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: false,
})

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    default: 'PVGC — Advanced Geotechnical Laboratory',
    template: '%s | PVGC',
  },
  description:
    'PVGC specializes in advanced geotechnical laboratory testing, tailings characterization, and precision engineering analysis. Trusted by leading engineering firms, mining companies, and infrastructure developers worldwide.',
  keywords: [
    'geotechnical laboratory',
    'soil testing',
    'triaxial testing',
    'ASTM testing',
    'liquefaction assessment',
    'rock testing',
    'hydraulic conductivity',
    'tailings characterization',
    'critical state line',
    'engineering testing',
    'PVGC',
  ],
  authors: [{ name: 'PVGC' }],
  creator: 'PVGC',
  publisher: 'PVGC',
  metadataBase: new URL('https://pvgc.com'),
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://pvgc.com',
    siteName: 'PVGC',
    title: 'PVGC — Advanced Geotechnical Laboratory',
    description:
      'Precision geotechnical testing and laboratory services. Trusted by engineers, mining companies, and infrastructure developers.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'PVGC Advanced Geotechnical Laboratory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PVGC — Advanced Geotechnical Laboratory',
    description: 'Precision geotechnical testing and laboratory services.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#F7F7F2',
}

// ─── Root Layout ──────────────────────────────────────────────────────────────

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-bg-primary text-text-primary antialiased">
        <LenisProvider>
          {/* Global navbar */}
          <Navbar />

          {/* Page content with transitions */}
          <PageTransition>
            <main>{children}</main>
          </PageTransition>

          {/* Global footer */}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  )
}
