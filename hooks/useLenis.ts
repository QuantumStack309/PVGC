'use client'

import { useEffect, useRef } from 'react'
import Lenis from '@studio-freight/lenis'

interface UseLenisOptions {
  duration?: number
  easing?: (t: number) => number
  orientation?: 'vertical' | 'horizontal'
  gestureOrientation?: 'vertical' | 'horizontal' | 'both'
  smoothWheel?: boolean
  smoothTouch?: boolean
  touchMultiplier?: number
}

const defaultOptions: UseLenisOptions = {
  duration: 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  smoothTouch: false,
  touchMultiplier: 2,
}

export function useLenis(options: UseLenisOptions = {}) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      ...defaultOptions,
      ...options,
    })

    lenisRef.current = lenis

    // Register with GSAP ticker if available
    const raf = (time: number) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    const rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return lenisRef
}
