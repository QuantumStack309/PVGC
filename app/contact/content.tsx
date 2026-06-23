'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Mail, Phone, MapPin, Clock, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { ease, viewportProps } from '@/lib/animations'
import { CONTACT_INFO, SERVICE_CATEGORIES } from '@/lib/constants'

// ─── Form state type ──────────────────────────────────────────────────────────

type FormData = {
  name: string; company: string; email: string; phone: string;
  service: string; description: string; timeline: string
}

const initialForm: FormData = {
  name: '', company: '', email: '', phone: '',
  service: '', description: '', timeline: '',
}

// ─── Input component ──────────────────────────────────────────────────────────

function Field({
  label, type = 'text', name, value, onChange, required, placeholder,
}: {
  label: string; type?: string; name: keyof FormData
  value: string; onChange: (v: string) => void
  required?: boolean; placeholder?: string
}) {
  return (
    <div className="group">
      <label className="block font-body text-body-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">
        {label}{required && <span className="text-sage-dark ml-0.5">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full bg-bg-primary border border-border rounded-lg px-4 py-3 font-body text-body-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/15 transition-all duration-200"
      />
    </div>
  )
}

function SelectField({
  label, name, value, onChange, required, options, placeholder,
}: {
  label: string; name: keyof FormData; value: string
  onChange: (v: string) => void; required?: boolean
  options: { value: string; label: string }[]; placeholder?: string
}) {
  return (
    <div>
      <label className="block font-body text-body-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">
        {label}{required && <span className="text-sage-dark ml-0.5">*</span>}
      </label>
      <select
        name={name}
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

// ─── Process steps ────────────────────────────────────────────────────────────

const processSteps = [
  { step: '01', title: 'Submit Inquiry', body: 'Complete the form with your project details, testing requirements, and timeline.' },
  { step: '02', title: 'Receive Proposal', body: 'Our team will provide a detailed scope, timeline, and cost estimate.' },
  { step: '03', title: 'Begin Testing', body: 'Upon approval, we coordinate sample receipt, testing, and provide regular progress updates.' },
]

// ─── Component ────────────────────────────────────────────────────────────────

export default function ContactContent() {
  const [form, setForm] = useState<FormData>(initialForm)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const set = (field: keyof FormData) => (value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'project-inquiry',
          name:        form.name,
          company:     form.company,
          email:       form.email,
          phone:       form.phone,
          service:     form.service,
          description: form.description,
          timeline:    form.timeline,
        }).toString(),
      })
      setSubmitted(true)
    } catch (err) {
      console.error('Form submission error:', err)
    } finally {
      setLoading(false)
    }
  }

  const serviceOptions = SERVICE_CATEGORIES.map((c) => ({
    value: c.id, label: c.category,
  }))
  serviceOptions.push({ value: 'other', label: 'Other / Not Sure' })

  const timelineOptions = [
    { value: 'immediate', label: 'Immediate (within 2 weeks)' },
    { value: '1-3mo', label: '1 – 3 months' },
    { value: '3-6mo', label: '3 – 6 months' },
    { value: '6plus', label: '6+ months / Planning phase' },
  ]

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
              Let's start your testing program.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: ease.premium }}
              className="font-body text-body-lg text-text-secondary leading-relaxed"
            >
              Submit your inquiry and our team will provide a detailed scope,
              timeline, and cost estimate — typically within 24 hours.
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
                      Inquiry received
                    </h2>
                    <p className="font-body text-body-md text-text-secondary leading-relaxed mb-8 max-w-sm mx-auto">
                      Thank you for reaching out. A member of our team will review
                      your project details and respond within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm(initialForm) }}
                      className="font-body text-body-sm text-text-muted hover:text-text-primary transition-colors duration-200"
                    >
                      Submit another inquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    name="project-inquiry"
                    onSubmit={handleSubmit}
                    data-netlify="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-surface border border-border rounded-2xl p-8 lg:p-10 space-y-6"
                  >
                    {/* Required by Netlify Forms */}
                    <input type="hidden" name="form-name" value="project-inquiry" />

                    <div>
                      <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-1 tracking-tight">
                        Project Inquiry
                      </h2>
                      <p className="font-body text-body-sm text-text-muted">
                        Fields marked with * are required.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Full Name" name="name" value={form.name} onChange={set('name')} required placeholder="Jane Smith" />
                      <Field label="Company" name="company" value={form.company} onChange={set('company')} placeholder="Engineering Firm Inc." />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Email" type="email" name="email" value={form.email} onChange={set('email')} required placeholder="jane@firm.com" />
                      <Field label="Phone" type="tel" name="phone" value={form.phone} onChange={set('phone')} placeholder="+1 (000) 000-0000" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <SelectField label="Testing Category" name="service" value={form.service} onChange={set('service')} options={serviceOptions} placeholder="Select a category" />
                      <SelectField label="Project Timeline" name="timeline" value={form.timeline} onChange={set('timeline')} options={timelineOptions} placeholder="When do you need results?" />
                    </div>

                    <div>
                      <label className="block font-body text-body-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">
                        Project Description<span className="text-sage-dark ml-0.5">*</span>
                      </label>
                      <textarea
                        name="description"
                        value={form.description}
                        onChange={(e) => set('description')(e.target.value)}
                        required
                        rows={5}
                        placeholder="Briefly describe your project, the materials to be tested, and the purpose of the testing program..."
                        className="w-full bg-bg-primary border border-border rounded-lg px-4 py-3 font-body text-body-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/15 transition-all duration-200 resize-none"
                      />
                    </div>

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
                          Submit Inquiry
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
                  {CONTACT_INFO.email && (
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-bg-secondary border border-border-light flex items-center justify-center shrink-0 group-hover:border-sage transition-colors duration-200">
                        <Mail size={13} className="text-text-muted group-hover:text-sage-dark transition-colors" />
                      </div>
                      <span className="font-body text-body-sm text-text-secondary group-hover:text-text-primary transition-colors duration-200">
                        {CONTACT_INFO.email}
                      </span>
                    </a>
                  )}
                  {CONTACT_INFO.phones?.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="flex items-center gap-3 group"
                    >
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
                      <p className="font-body text-body-sm text-text-primary font-medium">24-hour response</p>
                      <p className="font-body text-body-xs text-text-muted">Proposal turnaround on business days</p>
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
                  {processSteps.map((step, i) => (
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
