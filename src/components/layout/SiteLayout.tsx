import { useEffect, useRef, type ReactNode } from 'react'
import { useShowcaseMotion } from '../../hooks/useShowcaseMotion'
import { SiteHeader } from './SiteHeader'

interface SiteLayoutProps {
  children: ReactNode
  footer: ReactNode
}

export function SiteLayout({ children, footer }: SiteLayoutProps) {
  const main = useRef<HTMLElement>(null)
  useShowcaseMotion(main)

  useEffect(() => {
    // The initial fragment target becomes available after React mounts.
    const id = window.location.hash.slice(1)
    document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-30 rounded-control bg-dark px-4 py-2 text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main ref={main} id="main-content" tabIndex={-1}>{children}</main>
      {footer}
    </>
  )
}
