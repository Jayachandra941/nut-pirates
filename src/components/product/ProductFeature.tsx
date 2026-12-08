import { getProductIngredientScene } from '../../data/ingredientScenes'
import type { Product } from '../../types/product'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { IngredientField } from './IngredientField'
import { ProductImage } from './ProductImage'

const formatPrice = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

interface ProductFeatureProps {
  product: Product
  anchor?: string
}

export function ProductFeature({ product, anchor = product.id }: ProductFeatureProps) {
  const titleId = `product-${product.id}`
  const isDark = product.stage === 'chocolate'

  return (
    <section
      id={anchor}
      tabIndex={-1}
      data-product-feature
      aria-labelledby={titleId}
      className={`product-feature ${isDark ? 'product-feature-dark dark-surface' : 'product-feature-light'}`}
    >
      <div aria-hidden="true" className="product-wash" data-product-wash />
      <Container className="feature-layout">
        <div className="feature-copy" data-reveal-group>
          <SectionHeading id={titleId} className="feature-heading" data-reveal>{product.name}</SectionHeading>
          <p data-reveal className="mt-5 max-w-[34ch]">{product.description}</p>
          <ul data-reveal aria-label="Pack details" className="feature-details mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-bold">
            <li className="feature-price text-2xl tabular-nums">{formatPrice.format(product.priceInr)}</li>
            <li>{product.netWeightGrams} g</li>
            {product.quantity && <li>{product.quantity} inside</li>}
          </ul>
        </div>
        <div className="feature-art">
          <IngredientField placements={getProductIngredientScene(product.id)} />
          <div className="feature-pack" data-product-depth>
            <div data-product-packet>
              <ProductImage
                image={product.image}
                alt={`${product.name} packaging`}
                sizes="(min-width: 75rem) 18rem, (min-width: 48rem) 24vw, 12rem"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
