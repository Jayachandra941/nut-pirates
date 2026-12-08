import { brand, contactLinks, navigation } from '../../data/site'
import { SectionHeading } from '../ui/SectionHeading'
import { BrandLogo } from './BrandLogo'
import { Container } from './Container'

export function SiteFooter() {
  return (
    <footer id="contact" tabIndex={-1} className="story-transition story-transition--footer dark-surface bg-dark text-canvas" aria-labelledby="contact-heading">
      <div data-story-seam className="story-seam" aria-hidden="true" />
      <Container className="py-section">
        <div className="grid gap-grid sm:grid-cols-[1fr_auto]">
          <div>
            <a href="#home" aria-label={`${brand.name}, back to top`} className="footer-home inline-flex items-center gap-3">
              <BrandLogo />
              <span aria-hidden="true" className="wordmark">{brand.name}</span>
            </a>
            <p className="mt-5 font-serif text-product leading-tight">{brand.tagline}</p>
          </div>
          <div>
            <SectionHeading id="contact-heading" className="footer-heading">Contact</SectionHeading>
            {contactLinks.length > 0 && (
              <ul aria-label="Contact and social links" className="mt-3 grid gap-2">
                {contactLinks.map(({ href, label }) => (
                  <li key={href}><a href={href} className="underline underline-offset-4">{label}</a></li>
                ))}
              </ul>
            )}
            <nav aria-label="Footer navigation" className="mt-3">
              <ul className="flex max-w-xs flex-wrap gap-x-5 gap-y-2 text-sm">
                {navigation.map(({ href, label }) => (
                  <li key={href}><a href={href} className="inline-flex min-h-8 items-center underline-offset-4 hover:underline">{label}</a></li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <div className="mt-grid flex flex-wrap items-center justify-between gap-x-5 border-t border-sand/20 pt-3 text-sm text-sand">
          <p>© {new Date().getFullYear()} {brand.name}</p>
          <a
            href={import.meta.env.BASE_URL + 'ingredient-photo-credits.txt'}
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            Photo credits
          </a>
        </div>
      </Container>
    </footer>
  )
}
