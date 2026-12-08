import type { PackageImage, Product } from '../types/product'

function packageImage(id: string, height: number): PackageImage {
  const directory = `images/products/${id}`

  return {
    path: `${directory}-768.webp`,
    smaller: [256, 384, 512].map((width) => ({ path: `${directory}-${width}.webp`, width })),
    width: 768,
    height,
  }
}

export const products: readonly Product[] = [
  {
    id: 'all-treasure-mix',
    name: 'All Treasure Mix',
    priceInr: 35,
    netWeightGrams: 40,
    description: 'A mix of almonds, cashews, dates, pumpkin seeds, sunflower seeds, golden raisins and black raisins.',
    image: packageImage('all-treasure-mix', 1150),
    ingredients: 'Almonds, cashews, dates, pumpkin seeds, sunflower seeds, golden raisins and black raisins',
    stage: 'chocolate',
  },
  {
    id: 'dates-treasure',
    name: 'Dates Treasure',
    priceInr: 10,
    netWeightGrams: 20,
    quantity: '4 dates',
    description: 'Four little treasures in one convenient pack.',
    image: packageImage('dates-treasure', 1152),
    ingredients: 'Dates',
    stage: 'sand',
  },
]
