'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { ease } from '@/lib/animations'
import { Container } from '@/components/ui/Container'
import { SERVICE_CATEGORIES } from '@/lib/constants'
import { COUNTRIES } from '@/lib/countries'
import { isValidEmail, isValidPhone } from '@/lib/validation'
import { PhoneField } from '@/components/ui/PhoneField'

const COUNTRY_OPTIONS = COUNTRIES.map((c) => ({ value: c, label: c }))

// NOTE: same caveat as /post-project — the live wizard's static markup only
// exposes step 1 ("Basic Info"); steps 2-6 here are a reasonable
// reconstruction of the named steps (Accreditations / Test Capabilities /
// Equipment / Capacity & Pricing / Review & Submit), not a byte-exact copy.

const STEP_LABELS = ['Basic Info', 'Accreditations', 'Test Capabilities', 'Equipment', 'Capacity & Pricing', 'Review & Submit']

const ACCREDITATION_OPTIONS = [
  { value: 'accredited', label: 'ISO 17025 accredited' },
  { value: 'in-progress', label: 'ISO 17025 accreditation in progress' },
  { value: 'not-yet', label: 'Not yet accredited' },
]

type FormState = {
  labName: string; country: string; yearFounded: string; teamSize: string
  accreditationStatus: string
  testCapabilities: string[]
  equipmentList: string
  capacityEstimate: string
  contactName: string; contactEmail: string; contactPhone: string
}

const initialState: FormState = {
  labName: '', country: '', yearFounded: '', teamSize: '',
  accreditationStatus: '',
  testCapabilities: [],
  equipmentList: '',
  capacityEstimate: '',
  contactName: '', contactEmail: '', contactPhone: '',
}

function Input({
  label, value, onChange, placeholder, type = 'text', required, error,
}: {
  label: string; value: string; onChange: (v: string) => void
  placeholder?: string; type?: string; required?: boolean; error?: string
}) {
  return (
    <div>
      <label className="block font-body text-body-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">
        {label}{required && <span className="text-sage-dark ml-0.5">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        aria-invalid={!!error}
        className="w-full bg-bg-primary border border-border rounded-lg px-4 py-3 font-body text-body-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/15 transition-all duration-200"
      />
      {error && <p className="mt-1.5 font-body text-body-xs text-red-600">{error}</p>}
    </div>
  )
}

function TextArea({
  label, value, onChange, placeholder, rows = 4,
}: {
  label: string; value: string; onChange: (v: string) => void
  placeholder?: string; rows?: number
}) {
  return (
    <div>
      <label className="block font-body text-body-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full bg-bg-primary border border-border rounded-lg px-4 py-3 font-body text-body-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/15 transition-all duration-200 resize-none"
      />
    </div>
  )
}

function Select({
  label, value, onChange, options, placeholder, required,
}: {
  label: string; value: string; onChange: (v: string) => void
  options: { value: string; label: string }[]; placeholder?: string; required?: boolean
}) {
  return (
    <div>
      <label className="block font-body text-body-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">
        {label}{required && <span className="text-sage-dark ml-0.5">*</span>}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full bg-bg-primary border border-border rounded-lg px-4 py-3 font-body text-body-sm text-text-primary focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/15 transition-all duration-200 appearance-none"
      >
        <option value="" disabled>{placeholder ?? 'Select...'}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  )
}

export default function RegisterLabContent() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormState>(initialState)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const set = (field: keyof FormState) => (value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const toggleCapability = (name: string) =>
    setForm((prev) => ({
      ...prev,
      testCapabilities: prev.testCapabilities.includes(name)
        ? prev.testCapabilities.filter((c) => c !== name)
        : [...prev.testCapabilities, name],
    }))

  const isLast = step === STEP_LABELS.length - 1

  const contactEmailError = form.contactEmail && !isValidEmail(form.contactEmail)
    ? 'Enter a valid email address.' : undefined
  const contactPhoneError = form.contactPhone && !isValidPhone(form.contactPhone)
    ? 'Enter a valid phone number.' : undefined

  const canContinue = () => {
    if (step === 0) return form.labName && form.country
    if (step === 5) return form.contactEmail && !contactEmailError && !contactPhoneError
    return true
  }

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isLast) {
      setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1))
      return
    }
    if (contactEmailError || contactPhoneError) {
      setError('Please fix the highlighted fields before submitting.')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/register-lab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, testCapabilities: form.testCapabilities.join(', ') }),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong — please try again.')
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong — please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="relative bg-bg-primary min-h-screen">
      <Container size="sm" className="pt-[calc(var(--nav-height)+3.5rem)] pb-24 max-w-3xl mx-auto">
        {submitted ? (
          <div className="bg-surface border border-border rounded-2xl px-8 py-16 text-center">
            <div className="w-14 h-14 rounded-full bg-sage-surface border border-sage flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={24} className="text-sage-dark" strokeWidth={1.75} />
            </div>
            <h1 className="font-heading font-bold text-heading-md text-text-primary mb-3 tracking-tight">
              Application received
            </h1>
            <p className="font-body text-body-md text-text-secondary leading-relaxed mb-8 max-w-sm mx-auto">
              PVGC reviews every application — credentials, equipment, and
              capacity. Approved labs typically hear back within 5 business days.
            </p>
            <Link href="/" className="font-body text-body-sm text-text-muted hover:text-text-primary transition-colors duration-200">
              Back to home
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-10">
              <h1 className="font-heading font-bold text-heading-lg text-text-primary tracking-tight mb-2">
                Register a Laboratory
              </h1>
              <p className="font-body text-body-md text-text-secondary">
                Join the PVGC lab network. Takes about 10 minutes — PVGC
                reviews applications within 5 business days.
              </p>
            </div>

            <div className="mb-8">
              <div className="h-1.5 bg-bg-secondary rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-sage rounded-full"
                  animate={{ width: `${((step + 1) / STEP_LABELS.length) * 100}%` }}
                  transition={{ duration: 0.4, ease: ease.premium }}
                />
              </div>
              <p className="font-mono text-mono-sm text-text-muted mt-3">
                Step {step + 1} of {STEP_LABELS.length} — {STEP_LABELS[step]}
              </p>
            </div>

            <form onSubmit={handleNext} className="bg-surface border border-border rounded-2xl p-7 lg:p-10 space-y-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.3, ease: ease.premium }}
                  className="space-y-5"
                >
                  {step === 0 && (
                    <>
                      <Input label="Laboratory Name" value={form.labName} onChange={set('labName')} required placeholder="e.g. Cascade Geotechnical Labs" />
                      <Select label="Country" value={form.country} onChange={set('country')} options={COUNTRY_OPTIONS} placeholder="Select a country" required />
                      <Input label="Year Founded" type="number" value={form.yearFounded} onChange={set('yearFounded')} placeholder="e.g. 2012" />
                      <Input label="Team Size" value={form.teamSize} onChange={set('teamSize')} placeholder="e.g. 18" />
                    </>
                  )}

                  {step === 1 && (
                    <Select
                      label="Accreditation Status"
                      value={form.accreditationStatus}
                      onChange={set('accreditationStatus')}
                      options={ACCREDITATION_OPTIONS}
                      placeholder="Select your current status"
                    />
                  )}

                  {step === 2 && (
                    <div>
                      <label className="block font-body text-body-xs font-medium text-text-secondary mb-3 uppercase tracking-wider">
                        Test Capabilities — select every category your lab covers
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {SERVICE_CATEGORIES.map((cat) => (
                          <button
                            type="button"
                            key={cat.id}
                            onClick={() => toggleCapability(cat.category)}
                            className={`text-left px-4 py-3 rounded-lg border font-body text-body-sm transition-all duration-200 ${
                              form.testCapabilities.includes(cat.category)
                                ? 'bg-sage-surface border-sage text-text-primary'
                                : 'bg-bg-primary border-border text-text-secondary hover:border-sage'
                            }`}
                          >
                            {cat.category}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <TextArea
                      label="Equipment List"
                      value={form.equipmentList}
                      onChange={set('equipmentList')}
                      rows={6}
                      placeholder="List key equipment — triaxial, direct shear, consolidation cells, etc."
                    />
                  )}

                  {step === 4 && (
                    <>
                      <Input label="Monthly Sample Capacity (estimate)" value={form.capacityEstimate} onChange={set('capacityEstimate')} placeholder="e.g. ~60 samples / month" />
                      <div className="bg-bg-secondary border border-border-light rounded-lg p-5 space-y-2">
                        <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                          <strong className="text-text-primary">Registration:</strong> CAD $500–$1,500/yr
                        </p>
                        <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                          <strong className="text-text-primary">Project commission:</strong> 8–12%, charged only when you win a project
                        </p>
                        <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                          <strong className="text-text-primary">Featured listing:</strong> CAD $200–$500/mo, optional
                        </p>
                      </div>
                    </>
                  )}

                  {step === 5 && (
                    <>
                      <div className="bg-bg-secondary border border-border-light rounded-lg p-5 space-y-1.5 mb-2">
                        <p className="font-body text-body-sm text-text-primary font-medium">{form.labName || 'Your laboratory'}</p>
                        <p className="font-body text-body-xs text-text-muted">{form.country || '—'} · {form.testCapabilities.length} categor{form.testCapabilities.length === 1 ? 'y' : 'ies'} selected</p>
                      </div>
                      <Input label="Contact Name" value={form.contactName} onChange={set('contactName')} placeholder="Jane Smith" />
                      <Input label="Contact Email" type="email" value={form.contactEmail} onChange={set('contactEmail')} required placeholder="jane@lab.com" error={contactEmailError} />
                      <PhoneField label="Contact Phone" value={form.contactPhone} onChange={set('contactPhone')} error={contactPhoneError} />
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              {error && <p className="font-body text-body-sm text-red-600">{error}</p>}

              <div className="flex items-center justify-between pt-3">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(s - 1, 0))}
                  disabled={step === 0}
                  className="inline-flex items-center gap-1.5 font-body text-body-sm text-text-muted hover:text-text-primary disabled:opacity-0 transition-colors duration-200"
                >
                  <ArrowLeft size={15} />
                  Back
                </button>

                <button
                  type="submit"
                  disabled={loading || !canContinue()}
                  className="inline-flex items-center justify-center gap-2.5 font-body font-semibold text-body-sm px-7 py-3.5 rounded-full bg-text-primary text-bg-primary hover:bg-brown disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                >
                  {loading ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      Submitting...
                    </>
                  ) : isLast ? (
                    <>
                      Submit Application
                      <ArrowRight size={15} />
                    </>
                  ) : (
                    <>
                      Continue
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </Container>
    </section>
  )
}
