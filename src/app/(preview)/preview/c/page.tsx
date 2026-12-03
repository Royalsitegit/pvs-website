import type { Metadata } from 'next'

import { HomeC } from '@/previews/c/HomeC'

export const metadata: Metadata = {
  title: 'C · Project Portfolio',
  robots: { index: false, follow: false },
}

export default function PreviewCHomePage() {
  return <HomeC />
}
