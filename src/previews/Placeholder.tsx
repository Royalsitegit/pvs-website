import React from 'react'

export function PhotoPlaceholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div className={`pvsp-ph ${className}`} role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  )
}
