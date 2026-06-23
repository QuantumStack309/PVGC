import type { Metadata } from 'next'
import IndustriesContent from './content'

export const metadata: Metadata = {
  title: 'Industries Served — PVGC',
  description: 'PVGC provides advanced geotechnical laboratory testing for mining, infrastructure, environmental, construction, government, and energy sectors across North America.',
}

export default function IndustriesPage() {
  return <IndustriesContent />
}
