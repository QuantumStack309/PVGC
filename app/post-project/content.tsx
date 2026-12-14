'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Upload } from 'lucide-react'
import { ease } from '@/lib/animations'
import { Container } from '@/components/ui/Container'
import { PROJECT_TYPES, PROJECT_TIMELINE_OPTIONS } from '@/lib/constants'
import { COUNTRIES } from '@/lib/countries'
import { isValidEmail, isValidPhone } from '@/lib/validation'
import { PhoneField } from '@/components/ui/PhoneField'

const COUNTRY_OPTIONS = COUNTRIES.map((c) => ({ value: c, label: c }))

// ─── Steps ──────────────────────────────────────────────────────────────────
// NOTE: the live site's wizard only exposes step 1's fields in its static
// markup (the rest is client-side state) — steps 2-5 below are a faithful,
// reasonable reconstruction of "Testing Requirements / Logistics / Upload
// Brief / Contact Info", not a byte-exact copy of fields we never saw.

const STEP_LABELS = ['Project Basics', 'Testing Requirements', 'Logistics', 'Upload Brief', 'Contact Info']

type FormState = {
  companyName: string; siteName: string; country: string; projectType: string
  testTypes: string; sampleCount: string; specialRequirements: string
  shippingMethod: string; desiredTimeline: string
  briefNotes: string
  contactName: string; contactEmail: string; contactPhone: string
}

const initialState: FormState = {
  companyName: '', siteName: '', country: '', projectType: '',
  testTypes: '', sampleCount: '', specialRequirements: '',
  shippingMethod: '', desiredTimeline: '',
  briefNotes: '',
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
  label, value, onChange, placeholder, required, rows = 4,
}: {
  label: string; value: string; onChange: (v: string) => void
  placeholder?: string; required?: boolean; rows?: number
}) {
  return (
    <div>
      <label className="block font-body text-body-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">
        {label}{required && <span className="text-sage-dark ml-0.5">*</span>}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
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
        <option value="" disabled>{placeholder ?? 'Select a project type'}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  )
}

export default function PostProjectContent() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormState>(initialState)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const set = (field: keyof FormState) => (value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const isLast = step === STEP_LABELS.length - 1

  const contactEmailError = form.contactEmail && !isValidEmail(form.contactEmail)
    ? 'Enter a valid email address.' : undefined
  const contactPhoneError = form.contactPhone && !isValidPhone(form.contactPhone)
    ? 'Enter a valid phone number.' : undefined

  const canContinue = () => {
    if (step === 0) return form.companyName && form.country && form.projectType
    if (step === 1) return form.testTypes
    if (step === 4) return form.contactEmail && !contactEmailError && !contactPhoneError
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
      const res = await fetch('/api/post-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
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
              Project posted
            </h1>
            <p className="font-body text-body-md text-text-secondary leading-relaxed mb-8 max-w-sm mx-auto">
              We&rsquo;re matching your brief to qualified labs now. Proposals
              typically arrive within 24 hours.
            </p>
            <Link href="/" className="font-body text-body-sm text-text-muted hover:text-text-primary transition-colors duration-200">
              Back to home
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-10">
              <h1 className="font-heading font-bold text-heading-lg text-text-primary tracking-tight mb-2">
                Post a Project
              </h1>
              <p className="font-body text-body-md text-text-secondary">
                Tell us about your project. Free to post — PVGC only charges
                labs a placement fee when you award a project.
              </p>
            </div>

            {/* Progress */}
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
                      <Input label="Company Name" value={form.companyName} onChange={set('companyName')} required placeholder="e.g. Northern Ridge Mining Corp." />
                      <Input label="Mine / Site Name" value={form.siteName} onChange={set('siteName')} placeholder="e.g. Copper Ridge Site" />
                      <Select label="Country" value={form.country} onChange={set('country')} options={COUNTRY_OPTIONS} placeholder="Select a country" required />
                      <Select label="Project Type" value={form.projectType} onChange={set('projectType')} options={PROJECT_TYPES} required />
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <TextArea label="Test Types Needed" value={form.testTypes} onChange={set('testTypes')} required rows={4} placeholder="e.g. Triaxial strength testing, 1-D consolidation, tailings characterization..." />
                      <Input label="Sample Count" type="number" value={form.sampleCount} onChange={set('sampleCount')} placeholder="e.g. 40" />
                      <TextArea label="Special Requirements" value={form.specialRequirements} onChange={set('specialRequirements')} rows={3} placeholder="Non-standard test protocols, turnaround constraints, certifications needed..." />
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <Input label="Sample Shipping Method" value={form.shippingMethod} onChange={set('shippingMethod')} placeholder="e.g. Courier from site, lab pickup..." />
                      <Select label="Desired Timeline" value={form.desiredTimeline} onChange={set('desiredTimeline')} options={PROJECT_TIMELINE_OPTIONS} placeholder="When do you need results?" />
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <div>
                        <label className="block font-body text-body-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">
                          Upload Brief <span className="text-text-muted normal-case font-normal">(optional)</span>
                        </label>
                        <div className="flex items-center gap-3 border border-dashed border-border rounded-lg px-4 py-6 text-center justify-center">
                          <Upload size={20} className="text-text-muted" strokeWidth={1.5} />
                          <span className="font-body text-body-sm text-text-muted">
                            File upload coming soon — describe your project below for now.
                          </span>
                        </div>
                      </div>
                      <TextArea label="Brief Notes" value={form.briefNotes} onChange={set('briefNotes')} rows={5} placeholder="Anything else labs should know about this project..." />
                    </>
                  )}

                  {step === 4 && (
                    <>
                      <Input label="Contact Name" value={form.contactName} onChange={set('contactName')} placeholder="Jane Smith" />
                      <Input label="Contact Email" type="email" value={form.contactEmail} onChange={set('contactEmail')} required placeholder="jane@firm.com" error={contactEmailError} />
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
                      Submit Project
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
