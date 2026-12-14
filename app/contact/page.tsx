import type { Metadata } from 'next'
import ContactContent from './content'

export const metadata: Metadata = {
  title: 'Contact & Project Inquiry — PVGC',
  description: 'Submit a testing inquiry to PVGC. Our team will provide a detailed scope, timeline, and cost estimate typically within 24 hours.',
}

export default function ContactPage() {
  return <ContactContent />
}
