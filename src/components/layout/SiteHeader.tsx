import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { brand, navigation } from '../../data/site'
import { BrandLogo } from './BrandLogo'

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
    <header className="site-header sticky top-0 z-20">
      <div
        className="site-header-inner"
        data-hero-navigation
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
          className="site-brand"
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
          data-open={isOpen}
          aria-label="Main navigation"
          className={`header-navigation md:block ${isOpen ? 'block' : 'hidden'}`}
        >
          <ul className="site-nav-links">
            {navigation.map(({ href, label }) => (
              <li key={href} className={href === '#home' || href === '#contact' ? 'md:hidden' : undefined}>
                <a href={href} onClick={() => setIsOpen(false)}>
                  {href === '#our-treasures' ? 'The Treasures' : label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#our-treasures" className="site-explore hidden md:inline-flex">
          Explore <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
