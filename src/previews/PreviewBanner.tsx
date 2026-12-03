import Link from 'next/link'
import React from 'react'

export function PreviewBanner({ direction }: { direction: string }) {
  return (
    <div className="pvsp-banner">
      <p>
        Design preview — {direction}. Not the live site.
      </p>
      <nav aria-label="Preview navigation">
        <Link href="/preview">All previews</Link>
        <Link href="/preview/a">A</Link>
        <Link href="/preview/b">B</Link>
        <Link href="/preview/c">C</Link>
        <Link href="/">Live site</Link>
      </nav>
    </div>
  )
}
