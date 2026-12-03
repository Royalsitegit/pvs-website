import type { Metadata } from 'next'

import { ProductB } from '@/previews/b/ProductB'

export const metadata: Metadata = {
  title: 'B · Worcester C44',
  robots: { index: false, follow: false },
}

export default function PreviewBProductPage() {
  return <ProductB />
}
