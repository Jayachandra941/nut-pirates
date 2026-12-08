import { getProductIngredientScene } from '../../data/ingredientScenes'
import type { Product } from '../../types/product'
import { IngredientField } from './IngredientField'
import { ProductImage } from './ProductImage'

const formatPrice = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const campaignCopy = {
  sand: { backdrop: 'DATES', headline: ['Four dates.', 'One treasure.'] },
  chocolate: { backdrop: 'TREASURE', headline: ['A little bit', 'of everything.'] },
} as const

interface ProductFeatureProps {
  product: Product
  anchor?: string
}

export function ProductFeature({ product, anchor = product.id }: ProductFeatureProps) {
  const titleId = `product-${product.id}`
  const dark = product.stage === 'chocolate'
  const copy = campaignCopy[product.stage]

  return (
    <section
      id={anchor}
      tabIndex={-1}
      data-product-feature
      aria-labelledby={titleId}
      className={`product-feature ${dark ? 'product-feature-dark dark-surface' : 'product-feature-light'}`}
    >
      <div aria-hidden="true" className="product-wash" data-product-wash />
      <div className="campaign-frame">
        <div className="campaign-type" data-product-type aria-hidden="true">
          <span>{copy.backdrop}</span>
        </div>
        <div className="campaign-copy" data-reveal-group>
          <h2 id={titleId} className="campaign-name" data-reveal>{product.name}</h2>
          <p className="campaign-headline" data-reveal>
            <span>{copy.headline[0]}</span>{' '}
            <span>{copy.headline[1]}</span>
          </p>
        </div>
        <div className="campaign-stage">
          <IngredientField placements={getProductIngredientScene(product.id)} />
          <div className="campaign-pack" data-product-depth>
            <div data-product-float>
              <div data-product-packet>
                <ProductImage
                  image={product.image}
                  alt={`${product.name} packaging`}
                  sizes="(min-width: 64rem) min(28vw, 42svh), (min-width: 48rem) and (max-height: 39.99rem) 12.2rem, (min-width: 40rem) 18rem, 58vw"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="campaign-facts" data-reveal-group>
          <p className="campaign-price" data-reveal>{formatPrice.format(product.priceInr)}</p>
          <ul className="campaign-specs" aria-label="Pack details" data-reveal>
            <li>{product.netWeightGrams} g</li>
            {product.quantity && <li>{product.quantity} inside</li>}
          </ul>
          {dark && <p className="campaign-summary" data-reveal>{product.ingredients}.</p>}
        </div>
      </div>
    </section>
  )
}
