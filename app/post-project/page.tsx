import type { Metadata } from 'next'
import PostProjectContent from './content'

export const metadata: Metadata = {
  title: 'Post a Project | PVGC',
  description: 'Tell us about your project. Free to post — PVGC only charges labs a placement fee when you award a project.',
}

export default function PostProjectPage() {
  return <PostProjectContent />
}
