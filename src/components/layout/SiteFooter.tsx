import { ArrowUp } from 'lucide-react'
import { brand, contactLinks, navigation } from '../../data/site'
import { BrandLogo } from './BrandLogo'

const footerNavigation = [
  ...navigation.filter(({ href }) => href !== '#contact'),
  { href: '#ingredients', label: 'What’s Inside' },
]

export function SiteFooter() {
  return (
    <footer id="contact" tabIndex={-1} className="story-transition story-transition--footer dark-surface brand-closeout" aria-labelledby="footer-wordmark">
      <div data-story-seam className="story-seam" aria-hidden="true" />
      <div className="brand-closeout__frame">
        <div className="brand-closeout__top">
          <div className="brand-closeout__identity">
            <BrandLogo />
            <div>
              <p className="brand-closeout__tagline">{brand.tagline}.</p>
              <p className="brand-closeout__line">Small packs. Big treasures.</p>
            </div>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="brand-closeout__nav">
              {footerNavigation.map(({ href, label }) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <a href="#home" className="brand-closeout__top-link">
            Back to Top <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
        {contactLinks.length > 0 && (
          <ul aria-label="Contact and social links" className="brand-closeout__nav">
            {contactLinks.map(({ href, label }) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        )}
        <h2 id="footer-wordmark" className="chapter-display brand-closeout__wordmark">{brand.name}.</h2>
        <div className="brand-closeout__legal">
          <p>© {new Date().getFullYear()} {brand.name}</p>
          <a href={import.meta.env.BASE_URL + 'ingredient-photo-credits.txt'}>Photo credits</a>
        </div>
      </div>
    </footer>
  )
}
