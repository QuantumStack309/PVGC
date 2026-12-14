import type { Metadata } from 'next'
import ForMineSitesContent from './content'

export const metadata: Metadata = {
  title: 'For Mine Sites — Find the Right Lab, Fast | PVGC',
  description:
    'Post your geotechnical testing project once and get matched with qualified, accredited labs within 24 hours. No cold-emailing a dozen labs and waiting weeks.',
}

export default function ForMineSitesPage() {
  return <ForMineSitesContent />
}
