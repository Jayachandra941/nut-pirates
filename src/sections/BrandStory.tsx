export function BrandStory() {
  return (
    <section id="our-story" tabIndex={-1} aria-labelledby="story-heading" className="story-transition story-transition--brand brand-chapter">
      <div data-story-seam className="story-seam" aria-hidden="true" />
      <div className="brand-chapter__frame" data-reveal-group>
        <svg className="brand-chapter__map" viewBox="0 0 1200 680" fill="none" aria-hidden="true">
          <path data-map-route stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2.5" pathLength="100"
            d="M-30 520C115 611 324 678 490 569S498 358 651 298s313 123 408 1S1000 78 1127 11" />
          <path stroke="currentColor" strokeWidth="1.5" d="m1120 8 15 15m0-15-15 15M55 521l18 18m0-18-18 18" />
        </svg>
        <div className="brand-chapter__copy">
          <p className="eyebrow" data-reveal>Our story</p>
          <h2 id="story-heading" className="chapter-display brand-chapter__title" data-reveal>
            <span>Treasure</span>{' '}<span>Every Day.</span>
          </h2>
          <p className="brand-chapter__body" data-reveal>
            A good snack break is worth looking forward to. Our dates and mixes come in small packs you can slip into a bag and open whenever you need a little pause.
          </p>
        </div>
        <div className="brand-chapter__art">
          <svg className="brand-chapter__compass" viewBox="0 0 96 96" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="48" cy="48" r="34" strokeWidth="1" />
            <path d="M48 4v22m0 44v22M4 48h22m44 0h22M48 27l7 14 14 7-14 7-7 14-7-14-14-7 14-7z" strokeWidth="1.5" />
            <circle cx="48" cy="48" r="3" fill="currentColor" />
          </svg>
          <span className="brand-logo brand-chapter__seal">
            <img
              src={import.meta.env.BASE_URL + 'images/brand/nut-pirates-logo.webp'}
              alt="Nut Pirates brand seal with the pirate almond mascot"
              width={1178}
              height={912}
              loading="lazy"
              decoding="async"
            />
          </span>
        </div>
      </div>
    </section>
  )
}
