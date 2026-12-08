import type { ComponentPropsWithoutRef } from 'react'

interface ContainerProps extends ComponentPropsWithoutRef<'div'> {
  size?: 'site' | 'reading'
}

export function Container({ className = '', size = 'site', ...props }: ContainerProps) {
  const width = size === 'reading' ? 'max-w-reading' : 'max-w-site'

  return <div {...props} className={`mx-auto w-full ${width} px-gutter ${className}`} />
}
