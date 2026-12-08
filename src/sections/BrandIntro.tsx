import { Container } from '../components/layout/Container'
import { IngredientField } from '../components/product/IngredientField'
import { ProductImage } from '../components/product/ProductImage'
import { Button } from '../components/ui/Button'
import { SectionHeading } from '../components/ui/SectionHeading'
import { brandIngredientScene } from '../data/ingredientScenes'
import { products } from '../data/products'
import { brand } from '../data/site'
import { heroImageSizes } from '../utils/packageImages'

export function BrandIntro() {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="brand-title" className="hero">
      <Container className="hero-layout">
        <div className="hero-copy">
          <p data-hero-copy className="eyebrow">{brand.tagline}</p>
          <SectionHeading as="h1" id="brand-title" className="mt-4">
            <span data-hero-copy className="block">Small Packs.</span>
            <span data-hero-copy className="block">Big Treasures.</span>
          </SectionHeading>
          <p data-hero-copy className="mt-5">Discover a little treasure in every pack.</p>
          <div data-hero-copy className="mt-7">
            <Button href="#our-treasures">Explore the Treasures</Button>
          </div>
        </div>
        <figure className="hero-visual">
          <div className="hero-art" data-hero-art>
            <IngredientField placements={brandIngredientScene} appearance="hero" />
            {products.map((product) => (
              <div key={product.id} className={`hero-pack hero-pack-${product.stage}`}>
                <div data-hero-float>
                  <div data-hero-tilt>
                    <div data-hero-packet>
                      <ProductImage
                        image={product.image}
                        alt={`${product.name} packaging`}
                        sizes={heroImageSizes}
                        className="w-full"
                        loading="eager"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <figcaption className="hero-ingredient-caption">Illustrative ingredient imagery</figcaption>
        </figure>
      </Container>
    </section>
  )
}
