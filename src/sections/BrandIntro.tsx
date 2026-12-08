import { ArrowDown } from 'lucide-react'
import { IngredientField } from '../components/product/IngredientField'
import { ProductImage } from '../components/product/ProductImage'
import { brandIngredientScene } from '../data/ingredientScenes'
import { products } from '../data/products'
import { brand } from '../data/site'
import { heroImageSizes } from '../utils/packageImages'

export function BrandIntro() {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="brand-title" className="hero">
      <div className="hero-copy">
        <p data-hero-copy className="hero-tagline">{brand.tagline}</p>
        <div data-hero-type-depth>
          <h1 id="brand-title" className="hero-title">
            <span data-hero-copy>Snack Like</span>{' '}
            <span data-hero-copy>A Pirate.</span>
          </h1>
        </div>
      </div>

      <figure className="hero-visual">
        <div className="hero-art" data-hero-art>
          <div className="hero-ground-shadow" aria-hidden="true" />
          <IngredientField placements={brandIngredientScene} appearance="hero" />
          {products.map((product) => (
            <div key={product.id} className={`hero-pack hero-pack-${product.stage}`}>
              <div data-hero-pack-depth>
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
            </div>
          ))}
        </div>
        <figcaption className="hero-ingredient-caption">Illustrative ingredient imagery</figcaption>
      </figure>

      <div className="hero-support" data-hero-support>
        <p className="hero-support-left">Small packs.<br />Big treasures.</p>
        <p className="hero-support-right">Two treasures.<br />One adventure.</p>
        <a href="#our-treasures" className="hero-discover">
          Scroll to discover <ArrowDown aria-hidden="true" size={17} data-hero-arrow />
        </a>
      </div>
    </section>
  )
}
