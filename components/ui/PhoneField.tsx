'use client'

import { DIAL_CODES } from '@/lib/countries'

// Splits a combined "+<dial> <number>" string into its two parts. Longest
// dial-code prefixes are checked first so e.g. "+1" doesn't shadow "+1242".
function splitPhone(value: string): { dial: string; number: string } {
  const trimmed = value.trim()
  if (!trimmed) return { dial: '+1', number: '' }

  const sorted = [...DIAL_CODES].sort((a, b) => b.dial.length - a.dial.length)
  const match = sorted.find((d) => trimmed.startsWith(d.dial))
  if (match) {
    return { dial: match.dial, number: trimmed.slice(match.dial.length).trim() }
  }
  return { dial: '+1', number: trimmed }
}

export function PhoneField({
  label, value, onChange, required, error,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  required?: boolean
  error?: string
}) {
  const { dial, number } = splitPhone(value)

  const update = (nextDial: string, nextNumber: string) => {
    const digitsOnly = nextNumber.trim()
    onChange(digitsOnly ? `${nextDial} ${digitsOnly}` : '')
  }

  return (
    <div>
      <label className="block font-body text-body-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">
        {label}{required && <span className="text-sage-dark ml-0.5">*</span>}
      </label>
      <div className="flex gap-2">
        <select
          value={dial}
          onChange={(e) => update(e.target.value, number)}
          aria-label="Country calling code"
          className="w-[108px] shrink-0 bg-bg-primary border border-border rounded-lg px-2 py-3 font-body text-body-sm text-text-primary focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/15 transition-all duration-200 appearance-none"
        >
          {DIAL_CODES.map((d) => (
            <option key={`${d.iso}-${d.dial}`} value={d.dial}>
              {d.dial} {d.iso}
            </option>
          ))}
        </select>
        <input
          type="tel"
          inputMode="tel"
          value={number}
          onChange={(e) => update(dial, e.target.value)}
          placeholder="000 000 0000"
          required={required}
          aria-invalid={!!error}
          className="w-full bg-bg-primary border border-border rounded-lg px-4 py-3 font-body text-body-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/15 transition-all duration-200"
        />
      </div>
      {error && <p className="mt-1.5 font-body text-body-xs text-red-600">{error}</p>}
    </div>
  )
}
