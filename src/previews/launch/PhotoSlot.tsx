import React from 'react'

type PhotoSlotProps = {
  label: string
  className?: string
  ratio?: 'hero' | 'square' | 'project'
}

export function PhotoSlot({ label, className = '', ratio = 'square' }: PhotoSlotProps) {
  return (
    <div
      className={`pvsp-slot pvsp-slot-${ratio} ${className}`.trim()}
      role="img"
      aria-label={`Photo slot: ${label}`}
    >
      <span>{label}</span>
    </div>
  )
}
