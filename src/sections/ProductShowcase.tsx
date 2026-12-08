import { ProductFeature } from '../components/product/ProductFeature'
import { products } from '../data/products'

export function ProductShowcase() {
  return products.map((product, index) => (
    <ProductFeature key={product.id} product={product} anchor={index === 0 ? 'our-treasures' : undefined} />
  ))
}
