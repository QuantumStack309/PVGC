import type { Metadata } from 'next'
import AboutContent from './content'

export const metadata: Metadata = {
  title: 'About PVGC — Advanced Geotechnical Laboratory',
  description: 'PVGC combines institutional-level research capability with the responsiveness of a dedicated specialist laboratory. Learn about our expertise, mission, and commitment to precision geotechnical testing.',
}

export default function AboutPage() {
  return <AboutContent />
}
