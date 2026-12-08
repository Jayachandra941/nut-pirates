import type { ComponentPropsWithoutRef } from 'react'

type ButtonProps =
  | (ComponentPropsWithoutRef<'a'> & { href: string })
  | (ComponentPropsWithoutRef<'button'> & { href?: never })

export function Button(props: ButtonProps) {
  const classes =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-control bg-dark px-5 py-2.5 text-center text-sm font-bold text-canvas transition-colors duration-(--transition-control) ease-brand hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60'
  const className = `${classes} ${props.className ?? ''}`

  if (props.href !== undefined) {
    return <a {...props} className={className} />
  }

  return <button {...props} type={props.type ?? 'button'} className={className} />
}
