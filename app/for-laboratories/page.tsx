import type { Metadata } from 'next'
import ForLaboratoriesContent from './content'

export const metadata: Metadata = {
  title: 'For Laboratories — Get Mining Project Work Delivered | PVGC',
  description:
    'Register once and start receiving mining project leads matched to your exact capabilities — no cold outreach, no bidding blind on RFPs.',
}

export default function ForLaboratoriesPage() {
  return <ForLaboratoriesContent />
}
