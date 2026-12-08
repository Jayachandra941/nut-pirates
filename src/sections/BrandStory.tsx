import { Container } from '../components/layout/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

export function BrandStory() {
  return (
    <section id="our-story" tabIndex={-1} aria-labelledby="story-heading" className="story-transition story-transition--brand story-section bg-sand py-section">
      <div data-story-seam className="story-seam" aria-hidden="true" />
      <Container className="story-layout" data-reveal-group>
        <div data-reveal>
          <p className="eyebrow">Our Story</p>
          <SectionHeading id="story-heading" className="story-heading mt-3">Treasure Every Day.</SectionHeading>
        </div>
        <p data-reveal className="max-w-[44ch]">
          Nut Pirates is built around a simple idea. A snack break should be easy to fit into your day and worth looking forward to.
          We put dates and mixes in convenient, accessible packs you can slip into a bag and enjoy whenever you need a little pause.
        </p>
      </Container>
    </section>
  )
}
