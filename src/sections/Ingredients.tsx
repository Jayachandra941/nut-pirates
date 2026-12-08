import { Container } from '../components/layout/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { products } from '../data/products'

export function Ingredients() {
  return (
    <section aria-labelledby="ingredients-heading" className="story-transition story-transition--ingredients bg-canvas py-section">
      <div data-story-seam className="story-seam" aria-hidden="true" />
      <Container className="ingredients-layout" data-reveal-group>
        <SectionHeading id="ingredients-heading" data-reveal>What’s inside</SectionHeading>
        <dl className="ingredient-list">
          {products.map((product) => (
            <div key={product.id} data-reveal>
              <dt className="text-sm font-bold">{product.name}</dt>
              <dd className="mt-2 font-serif text-product leading-tight">{product.ingredients}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
