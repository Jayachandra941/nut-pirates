import type { ReactNode } from 'react'

interface SectionHeadingProps {
  children: ReactNode
  id: string
  as?: 'h1' | 'h2'
  className?: string
  'data-reveal'?: boolean
}

export function SectionHeading({
  children,
  id,
  as: Heading = 'h2',
  className = '',
  'data-reveal': reveal,
}: SectionHeadingProps) {
  const size = Heading === 'h1' ? 'text-display' : 'text-section'

  return (
    <Heading id={id} data-reveal={reveal} className={`${size} leading-[1.06] font-medium tracking-tight text-balance ${className}`}>
      {children}
    </Heading>
  )
}
