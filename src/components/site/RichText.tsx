import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'
import React from 'react'

type Props = {
  data?: unknown
}

export function RichText({ data }: Props) {
  if (!data || typeof data !== 'object') return null
  let text = ''
  try {
    text = convertLexicalToPlaintext({ data: data as never })
  } catch {
    return null
  }
  if (!text.trim()) return null
  return (
    <div className="pvs-prose">
      {text.split(/\n{2,}/).map((paragraph) => (
        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
      ))}
    </div>
  )
}
