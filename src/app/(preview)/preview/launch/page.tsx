import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'

import { HomeLaunch } from '@/previews/launch/HomeLaunch'

export const metadata: Metadata = {
  title: 'Product launch direction',
  robots: { index: false, follow: false },
}

export default function LaunchPreviewPage() {
  return (
    <div className={GeistSans.className}>
      <HomeLaunch />
    </div>
  )
}
