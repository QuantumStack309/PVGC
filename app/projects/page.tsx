import type { Metadata } from 'next'
import ProjectsContent from './content'

export const metadata: Metadata = {
  title: 'Project Experience — PVGC',
  description: 'PVGC has delivered precision geotechnical testing for major mining, infrastructure, and environmental engineering projects across North America. Explore our project experience.',
}

export default function ProjectsPage() {
  return <ProjectsContent />
}
