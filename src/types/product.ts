export interface PackageImage {
  path: string
  smaller: readonly { path: string; width: number }[]
  width: number
  height: number
}

export interface Product {
  id: string
  name: string
  priceInr: number
  netWeightGrams: number
  quantity?: string
  description: string
  image: PackageImage
  ingredients: string
  stage: 'sand' | 'chocolate'
}
