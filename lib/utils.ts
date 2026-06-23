import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Merge Tailwind classes with clsx — the standard cn() helper */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Format number with + suffix (e.g. stat labels) */
export function formatStat(n: number, suffix = '+') {
  if (n >= 1000) return `${(n / 1000).toFixed(0)}k${suffix}`
  return `${n}${suffix}`
}

/** Truncate string */
export function truncate(str: string, maxLength: number, ellipsis = '…') {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength).trimEnd() + ellipsis
}

/** Pad number with leading zeros (e.g. 01, 02, ...) */
export function padNumber(n: number, digits = 2) {
  return String(n).padStart(digits, '0')
}

/** Clamp a number between min and max */
export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

/** Map a value from one range to another */
export function mapRange(
  value: number,
  inputMin: number,
  inputMax: number,
  outputMin: number,
  outputMax: number
) {
  return (
    outputMin +
    ((value - inputMin) / (inputMax - inputMin)) * (outputMax - outputMin)
  )
}

/** Delay promise — useful for async sequencing */
export const delay = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

/** Check if running on client */
export const isClient = typeof window !== 'undefined'

/** Get initials from name */
export function getInitials(name: string, maxChars = 2) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, maxChars)
}
