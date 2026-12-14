'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, ArrowRight, CheckCircle2, Loader2, Briefcase, FlaskConical } from 'lucide-react'
import { ease, viewportProps } from '@/lib/animations'
import { CONTACT_INFO, PROJECT_TIMELINE_OPTIONS } from '@/lib/constants'
import { COUNTRIES } from '@/lib/countries'
import { isValidEmail, isValidPhone } from '@/lib/validation'
import { PhoneField } from '@/components/ui/PhoneField'
import { cn } from '@/lib/utils'

const COUNTRY_OPTIONS = COUNTRIES.map((c) => ({ value: c, label: c }))

// ─── Form state types ──────────────────────────────────────────────────────────

type Mode = 'project' | 'lab'

type ProjectFormData = {
  company: string; location: string; email: string; phone: string
  testTypes: string; sampleVolume: string; timeline: string
}
type LabFormData = {
  labName: string; country: string; email: string; phone: string
}

const initialProjectForm: ProjectFormData = {
  company: '', location: '', email: '', phone: '', testTypes: '', sampleVolume: '', timeline: '',
}
const initialLabForm: LabFormData = { labName: '', country: '', email: '', phone: '' }

// ─── Input components ──────────────────────────────────────────────────────────

function Field({
  label, type = 'text', value, onChange, required, placeholder, error,
}: {
  label: string; type?: string
  value: string; onChange: (v: string) => void
  required?: boolean; placeholder?: string; error?: string
}) {
  return (
    <div className="group">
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

function SelectField({
  label, value, onChange, required, options, placeholder,
}: {
  label: string; value: string
  onChange: (v: string) => void; required?: boolean
  options: { value: string; label: string }[]; placeholder?: string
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
        <option value="">{placeholder ?? 'Select...'}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  )
}

// ─── What Happens Next steps ────────────────────────────────────────────────────

const processSteps = [
  { step: '01', title: 'Submit Brief', body: 'Complete the form with your project details, testing requirements, and timeline.' },
  { step: '02', title: 'Get Matched', body: 'PVGC matches your brief to qualified labs — options arrive within 24 hours.' },
  { step: '03', title: 'Select & Start', body: 'Choose a lab, coordinate sample shipment, and testing begins.' },
]

// ─── Component ────────────────────────────────────────────────────────────────

export default function ContactContent() {
  const [mode, setMode] = useState<Mode>('project')
  const [projectForm, setProjectForm] = useState<ProjectFormData>(initialProjectForm)
  const [labForm, setLabForm] = useState<LabFormData>(initialLabForm)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const setProject = (field: keyof ProjectFormData) => (value: string) =>
    setProjectForm((prev) => ({ ...prev, [field]: value }))
  const setLab = (field: keyof LabFormData) => (value: string) =>
    setLabForm((prev) => ({ ...prev, [field]: value }))

  const projectEmailError = projectForm.email && !isValidEmail(projectForm.email)
    ? 'Enter a valid email address.' : undefined
  const projectPhoneError = projectForm.phone && !isValidPhone(projectForm.phone)
    ? 'Enter a valid phone number.' : undefined
  const labEmailError = labForm.email && !isValidEmail(labForm.email)
    ? 'Enter a valid email address.' : undefined
  const labPhoneError = labForm.phone && !isValidPhone(labForm.phone)
    ? 'Enter a valid phone number.' : undefined

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (mode === 'project' && (projectEmailError || projectPhoneError)) {
      setError('Please fix the highlighted fields before submitting.')
      return
    }
    if (mode === 'lab' && (labEmailError || labPhoneError)) {
      setError('Please fix the highlighted fields before submitting.')
      return
    }

    setLoading(true)
    try {
      const payload = mode === 'project'
        ? { mode, ...projectForm }
        : { mode, ...labForm }

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Something went wrong — please try again.')
      }
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong — please try again.')
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setSubmitted(false)
    setProjectForm(initialProjectForm)
    setLabForm(initialLabForm)
    setError(null)
  }

  return (
    <>
      {/* Hero */}
      <section className="relative bg-bg-primary overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: [
              'radial-gradient(ellipse 55% 65% at 100% 0%, rgba(168,183,157,0.12) 0%, transparent 60%)',
              'radial-gradient(ellipse 40% 50% at 0% 100%, rgba(231,215,165,0.08) 0%, transparent 55%)',
            ].join(','),
          }}
        />
        <div className="container-pvgc pt-32 pb-16 lg:pt-40 lg:pb-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: ease.premium }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="block w-6 h-px bg-sage" />
            <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
              Contact
            </span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-end">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: ease.premium }}
              className="font-heading font-bold text-text-primary leading-[1.04] tracking-[-0.03em] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
            >
              Let&rsquo;s get you matched.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: ease.premium }}
              className="font-body text-body-lg text-text-secondary leading-relaxed"
            >
              Mine sites receive matched lab options within 24 hours. Labs
              receive an approval decision within 5 business days.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main 2-col */}
      <section className="bg-bg-secondary">
        <div className="container-pvgc section-py">
          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16">

            {/* ── Form ──────────────────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportProps}
              transition={{ duration: 0.8, ease: ease.premium }}
            >
              {/* Mode toggle */}
              {!submitted && (
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <button
                    type="button"
                    onClick={() => setMode('project')}
                    className={cn(
                      'flex items-center gap-2.5 px-5 py-3.5 rounded-xl border font-body text-body-sm font-medium transition-all duration-200',
                      mode === 'project'
                        ? 'bg-text-primary text-bg-primary border-text-primary'
                        : 'bg-surface text-text-secondary border-border hover:border-sage'
                    )}
                  >
                    <Briefcase size={15} />
                    I have a project
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('lab')}
                    className={cn(
                      'flex items-center gap-2.5 px-5 py-3.5 rounded-xl border font-body text-body-sm font-medium transition-all duration-200',
                      mode === 'lab'
                        ? 'bg-text-primary text-bg-primary border-text-primary'
                        : 'bg-surface text-text-secondary border-border hover:border-sage'
                    )}
                  >
                    <FlaskConical size={15} />
                    I am a laboratory
                  </button>
                </div>
              )}

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: ease.premium }}
                    className="bg-surface border border-sage rounded-2xl p-10 lg:p-14 text-center"
                  >
                    <div className="w-14 h-14 rounded-full bg-sage-surface border border-sage flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={24} className="text-sage-dark" strokeWidth={1.5} />
                    </div>
                    <h2 className="font-heading font-bold text-heading-md text-text-primary mb-3 tracking-tight">
                      {mode === 'project' ? 'Project received' : 'Inquiry received'}
                    </h2>
                    <p className="font-body text-body-md text-text-secondary leading-relaxed mb-8 max-w-sm mx-auto">
                      {mode === 'project'
                        ? 'Thank you — we’re matching your brief to qualified labs now. Expect options within 24 hours.'
                        : 'Thank you for your interest in joining the network. Our team will follow up shortly.'}
                    </p>
                    <button
                      onClick={reset}
                      className="font-body text-body-sm text-text-muted hover:text-text-primary transition-colors duration-200"
                    >
                      Submit another inquiry
                    </button>
                  </motion.div>
                ) : mode === 'project' ? (
                  <motion.form
                    key="project-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-surface border border-border rounded-2xl p-8 lg:p-10 space-y-6"
                  >
                    <div>
                      <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-1 tracking-tight">
                        Post Your Project
                      </h2>
                      <p className="font-body text-body-sm text-text-muted">
                        Fields marked with * are required. Free to post — PVGC
                        only charges labs a placement fee when you award a project.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Company Name" value={projectForm.company} onChange={setProject('company')} required placeholder="Northern Ridge Mining Corp." />
                      <Field label="Project Location" value={projectForm.location} onChange={setProject('location')} required placeholder="e.g. Chile" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Email" type="email" value={projectForm.email} onChange={setProject('email')} required placeholder="jane@firm.com" error={projectEmailError} />
                      <PhoneField label="Phone" value={projectForm.phone} onChange={setProject('phone')} error={projectPhoneError} />
                    </div>

                    <div>
                      <label className="block font-body text-body-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">
                        Test Types Needed<span className="text-sage-dark ml-0.5">*</span>
                      </label>
                      <textarea
                        value={projectForm.testTypes}
                        onChange={(e) => setProject('testTypes')(e.target.value)}
                        required
                        rows={4}
                        placeholder="e.g. Triaxial strength testing, 1-D consolidation, tailings characterization..."
                        className="w-full bg-bg-primary border border-border rounded-lg px-4 py-3 font-body text-body-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/15 transition-all duration-200 resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Sample Volume Estimate" value={projectForm.sampleVolume} onChange={setProject('sampleVolume')} placeholder="e.g. 40 samples" />
                      <SelectField label="Timeline" value={projectForm.timeline} onChange={setProject('timeline')} options={PROJECT_TIMELINE_OPTIONS} placeholder="When do you need results?" />
                    </div>

                    {error && (
                      <p className="font-body text-body-sm text-red-600">{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2.5 font-body font-semibold text-body-md px-7 py-4 rounded-full bg-text-primary text-bg-primary hover:bg-brown disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Post Project
                          <ArrowRight size={16} />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.form
                    key="lab-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-surface border border-border rounded-2xl p-8 lg:p-10 space-y-6"
                  >
                    <div>
                      <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-1 tracking-tight">
                        Join the Network
                      </h2>
                      <p className="font-body text-body-sm text-text-muted">
                        A quick way in — for the full application (accreditations,
                        equipment, pricing), use the Register a Lab form instead.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Laboratory Name" value={labForm.labName} onChange={setLab('labName')} required placeholder="e.g. Cascade Geotechnical Labs" />
                      <SelectField label="Country" value={labForm.country} onChange={setLab('country')} options={COUNTRY_OPTIONS} placeholder="Select a country" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Email" type="email" value={labForm.email} onChange={setLab('email')} required placeholder="contact@lab.com" error={labEmailError} />
                      <PhoneField label="Phone" value={labForm.phone} onChange={setLab('phone')} error={labPhoneError} />
                    </div>

                    {error && (
                      <p className="font-body text-body-sm text-red-600">{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2.5 font-body font-semibold text-body-md px-7 py-4 rounded-full bg-text-primary text-bg-primary hover:bg-brown disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Send Inquiry
                          <ArrowRight size={16} />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* ── Right sidebar ──────────────────────────────────── */}
            <div className="space-y-6">

              {/* Contact info */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportProps}
                transition={{ duration: 0.8, delay: 0.1, ease: ease.premium }}
                className="bg-surface border border-border rounded-2xl p-7"
              >
                <p className="font-mono text-label-sm uppercase tracking-widest text-text-muted mb-5">
                  Direct Contact
                </p>
                <div className="space-y-4">
                  <a href={`mailto:${CONTACT_INFO.projectsEmail}`} className="flex items-center gap-3 group">
                    <div className="w-8 h-8 rounded-lg bg-bg-secondary border border-border-light flex items-center justify-center shrink-0 group-hover:border-sage transition-colors duration-200">
                      <Mail size={13} className="text-text-muted group-hover:text-sage-dark transition-colors" />
                    </div>
                    <span className="font-body text-body-sm text-text-secondary group-hover:text-text-primary transition-colors duration-200">
                      {CONTACT_INFO.projectsEmail} <span className="text-text-muted">(projects)</span>
                    </span>
                  </a>
                  <a href={`mailto:${CONTACT_INFO.labsEmail}`} className="flex items-center gap-3 group">
                    <div className="w-8 h-8 rounded-lg bg-bg-secondary border border-border-light flex items-center justify-center shrink-0 group-hover:border-sage transition-colors duration-200">
                      <Mail size={13} className="text-text-muted group-hover:text-sage-dark transition-colors" />
                    </div>
                    <span className="font-body text-body-sm text-text-secondary group-hover:text-text-primary transition-colors duration-200">
                      {CONTACT_INFO.labsEmail} <span className="text-text-muted">(labs)</span>
                    </span>
                  </a>
                  {CONTACT_INFO.phones?.map((phone) => (
                    <a key={phone} href={`tel:${phone}`} className="flex items-center gap-3 group">
                      <div className="w-8 h-8 rounded-lg bg-bg-secondary border border-border-light flex items-center justify-center shrink-0 group-hover:border-sage transition-colors duration-200">
                        <Phone size={13} className="text-text-muted group-hover:text-sage-dark transition-colors" />
                      </div>
                      <span className="font-body text-body-sm text-text-secondary group-hover:text-text-primary transition-colors duration-200">
                        {phone}
                      </span>
                    </a>
                  ))}
                  {CONTACT_INFO.address && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-bg-secondary border border-border-light flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin size={13} className="text-text-muted" />
                      </div>
                      <span className="font-body text-body-sm text-text-secondary leading-relaxed">
                        {CONTACT_INFO.address}
                      </span>
                    </div>
                  )}
                  <div className="flex items-start gap-3 pt-2 border-t border-border-light">
                    <div className="w-8 h-8 rounded-lg bg-sage-surface border border-sage-subtle flex items-center justify-center shrink-0">
                      <Clock size={13} className="text-sage-dark" />
                    </div>
                    <div>
                      <p className="font-body text-body-sm text-text-primary font-medium">24-hour matching</p>
                      <p className="font-body text-body-xs text-text-muted">Lab options arrive fast</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Process */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportProps}
                transition={{ duration: 0.8, delay: 0.2, ease: ease.premium }}
                className="bg-surface border border-border rounded-2xl p-7"
              >
                <p className="font-mono text-label-sm uppercase tracking-widest text-text-muted mb-5">
                  What Happens Next
                </p>
                <div className="space-y-5">
                  {processSteps.map((step) => (
                    <div key={step.step} className="flex gap-4">
                      <span className="font-mono text-mono-sm text-text-muted w-6 shrink-0 pt-0.5">
                        {step.step}
                      </span>
                      <div>
                        <p className="font-body text-body-sm font-semibold text-text-primary mb-1">
                          {step.title}
                        </p>
                        <p className="font-body text-body-xs text-text-secondary leading-relaxed">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
