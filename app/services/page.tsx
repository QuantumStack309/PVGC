import type { Metadata } from 'next'
import ServicesContent from './content'

export const metadata: Metadata = {
  title: 'Testing Services — PVGC',
  description: 'Seven specialized geotechnical testing categories. Forty-plus ASTM standards. Triaxial, direct shear, hydraulic conductivity, rock testing, consolidation, filter testing, and unsaturated soils — all ASTM compliant.',
}

export default function ServicesPage() {
  return <ServicesContent />
}
