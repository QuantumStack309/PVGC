import type { Metadata } from 'next'
import RegisterLabContent from './content'

export const metadata: Metadata = {
  title: 'Register Your Laboratory | PVGC',
  description: 'Join the PVGC lab network. Takes about 10 minutes — PVGC reviews applications within 5 business days.',
}

export default function RegisterLabPage() {
  return <RegisterLabContent />
}
