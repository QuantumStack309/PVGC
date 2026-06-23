import type { Metadata } from 'next'
import ContactContent from './content'

export const metadata: Metadata = {
  title: 'Contact & Project Inquiry — PVGC',
  description: 'Submit a testing inquiry to PVGC. Our team will provide a detailed scope, timeline, and cost estimate typically within 24 hours.',
}

export default function ContactPage() {
  return (
    <>
      {/*
        Hidden form for Netlify's build-time detection.
        Netlify scans static HTML at deploy time — this ensures it registers
        all field names before any client-side rendering happens.
      */}
      <form name="project-inquiry" data-netlify="true" hidden>
        <input type="hidden" name="form-name" value="project-inquiry" />
        <input name="name" />
        <input name="company" />
        <input name="email" />
        <input name="phone" />
        <input name="service" />
        <input name="timeline" />
        <textarea name="description" />
      </form>

      <ContactContent />
    </>
  )
}
