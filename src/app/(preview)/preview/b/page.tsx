import type { Metadata } from 'next'

import { HomeB } from '@/previews/b/HomeB'

export const metadata: Metadata = {
  title: 'B · Industrial Photography',
  robots: { index: false, follow: false },
}

export default function PreviewBHomePage() {
  return <HomeB />
}
