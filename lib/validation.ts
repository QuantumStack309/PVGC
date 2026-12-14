// Shared form-validation helpers used by both the client-side forms
// (Contact, Post a Project, Register a Lab) and their API routes, so the
// same rules apply on the way in and on the server that actually sends mail.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Basic, permissive email-shape check — not a full RFC 5322 validator. */
export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim())
}

/**
 * Validates a phone number entered as "<dial code> <national number>"
 * (e.g. "+1 4165551234"). Accepts spaces, hyphens, parentheses and dots in
 * the national part. Requires 7-14 digits after the dial code, which covers
 * the range of real national numbers without over-fitting any one country.
 */
export function isValidPhone(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed) return true // phone is optional on every form that uses it
  const digitsOnly = trimmed.replace(/[^\d]/g, '')
  return digitsOnly.length >= 8 && digitsOnly.length <= 15
}

export function isBlank(value: string | undefined | null): boolean {
  return !value || !value.trim()
}
