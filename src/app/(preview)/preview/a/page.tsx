import type { Metadata } from 'next'

import { HomeA } from '@/previews/a/HomeA'

export const metadata: Metadata = {
  title: 'A · Engineering Catalogue',
  robots: { index: false, follow: false },
}

export default function PreviewAHomePage() {
  return <HomeA />
}
