import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { brand, navigation } from '../../data/site'
import { BrandLogo } from './BrandLogo'
import { Container } from './Container'

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 48rem)')
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setIsOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <header className="site-header sticky top-0 z-20 bg-canvas text-ink">
      <Container
        className="site-header-inner relative flex items-center justify-between gap-4"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && isOpen) {
            event.preventDefault()
            setIsOpen(false)
            toggle.current?.focus()
          }
        }}
      >
        <a
          href="#home"
          aria-label={`${brand.name} home`}
          className="inline-flex items-center gap-2.5"
          onClick={() => setIsOpen(false)}
        >
          <BrandLogo />
          <span aria-hidden="true" className="wordmark">{brand.name}</span>
        </a>
        <button
          ref={toggle}
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-controls="site-navigation"
          aria-expanded={isOpen}
          className="grid size-11 cursor-pointer place-items-center rounded-control border border-ink/25 md:hidden"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
        <nav
          id="site-navigation"
          aria-label="Main navigation"
          className={`header-navigation md:block ${isOpen ? 'block' : 'hidden'}`}
        >
          <ul className="flex flex-col md:flex-row md:items-center md:gap-8">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="flex min-h-11 items-center text-sm font-bold underline-offset-4 hover:underline"
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  )
}
