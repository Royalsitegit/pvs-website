import type { Metadata } from 'next'

import { ProductC } from '@/previews/c/ProductC'

export const metadata: Metadata = {
  title: 'C · Worcester C44',
  robots: { index: false, follow: false },
}

export default function PreviewCProductPage() {
  return <ProductC />
}
