export const ingredientImages = {
  date: { width: 320, height: 192 },
  almond: { width: 300, height: 173 },
  cashew: { width: 256, height: 221 },
  'pumpkin-seeds': { width: 176, height: 122 },
  'sunflower-seeds': { width: 192, height: 206 },
  'golden-raisins': { width: 224, height: 217 },
  'black-raisins': { width: 224, height: 203 },
} as const

export type IngredientId = keyof typeof ingredientImages

export interface IngredientPlacement {
  id: string
  ingredient: IngredientId
  left: number
  top: number
  width: number
  rotation: number
  layer: 'foreground' | 'background'
  drift: number
  duration: number
  desktopOnly?: boolean
  mobileOnly?: boolean
}

const datesScene: readonly IngredientPlacement[] = [
      { ingredient: 'date', id: 'upper-left', left: 19, top: 19, width: 15, rotation: -34, layer: 'background', drift: 8, duration: 1.76 },
      { ingredient: 'date', id: 'upper-right', left: 84, top: 25, width: 13, rotation: 42, layer: 'background', drift: -6, duration: 2.12 },
      { ingredient: 'date', id: 'lower-left', left: 12, top: 72, width: 19, rotation: 27, layer: 'foreground', drift: 11, duration: 1.92 },
      { ingredient: 'date', id: 'lower-right', left: 92, top: 79, width: 23, rotation: -30, layer: 'foreground', drift: -9, duration: 2.24 },
      { ingredient: 'date', id: 'outer-left', left: 6, top: 44, width: 10, rotation: -53, layer: 'background', drift: -5, duration: 2.02, desktopOnly: true },
      { ingredient: 'date', id: 'outer-right', left: 94, top: 49, width: 11, rotation: 66, layer: 'background', drift: 7, duration: 1.62, desktopOnly: true },
]

export const brandIngredientScene: readonly IngredientPlacement[] = [
  { id: 'left-cashew', ingredient: 'cashew', left: 3.6, top: 37, width: 17, rotation: -37, layer: 'foreground', drift: 9, duration: 1.88 },
  { id: 'lower-golden-raisin', ingredient: 'golden-raisins', left: 91, top: 67, width: 14, rotation: 27, layer: 'foreground', drift: -10, duration: 2.08 },
  { id: 'lower-almond', ingredient: 'almond', left: 14, top: 82, width: 16, rotation: 38, layer: 'foreground', drift: -8, duration: 1.73 },
  { id: 'upper-date', ingredient: 'date', left: 94, top: 12, width: 8, rotation: -20, layer: 'background', drift: 6, duration: 1.96 },
  { id: 'far-pumpkin', ingredient: 'pumpkin-seeds', left: 23, top: 13, width: 11, rotation: -47, layer: 'background', drift: 12, duration: 1.55 },
  { id: 'high-sunflower', ingredient: 'sunflower-seeds', left: 43, top: 4, width: 8, rotation: 32, layer: 'background', drift: -9, duration: 1.8 },
  { id: 'right-raisin', ingredient: 'black-raisins', left: 94, top: 33, width: 9, rotation: -12, layer: 'background', drift: -7, duration: 1.53 },
  { id: 'hero-pumpkin-mobile', ingredient: 'pumpkin-seeds', left: 4, top: 58, width: 8, rotation: -47, layer: 'foreground', drift: 8, duration: 1.55, mobileOnly: true },
  { id: 'hero-sunflower-mobile', ingredient: 'sunflower-seeds', left: 97, top: 48, width: 8, rotation: 32, layer: 'foreground', drift: -6, duration: 1.8, mobileOnly: true },
  { id: 'hero-black-raisin-mobile', ingredient: 'black-raisins', left: 98, top: 86, width: 8, rotation: -12, layer: 'foreground', drift: 5, duration: 1.53, mobileOnly: true },
]

export const editorialIngredientScene: readonly IngredientPlacement[] = [
  { id: 'date-feature', ingredient: 'date', left: 65, top: 71, width: 24, rotation: -19, layer: 'foreground', drift: -12, duration: 2.08 },
  { id: 'almond-feature', ingredient: 'almond', left: 19, top: 58, width: 18, rotation: 32, layer: 'foreground', drift: 10, duration: 1.86 },
  { id: 'cashew-feature', ingredient: 'cashew', left: 88, top: 37, width: 14, rotation: 61, layer: 'foreground', drift: -8, duration: 1.65 },
  { id: 'golden-detail', ingredient: 'golden-raisins', left: 39, top: 82, width: 8, rotation: -14, layer: 'background', drift: 9, duration: 1.76 },
  { id: 'pumpkin-detail', ingredient: 'pumpkin-seeds', left: 12, top: 23, width: 11, rotation: -43, layer: 'background', drift: -7, duration: 1.68, desktopOnly: true },
  { id: 'sunflower-detail', ingredient: 'sunflower-seeds', left: 72, top: 15, width: 8, rotation: 32, layer: 'background', drift: 6, duration: 1.9, desktopOnly: true },
  { id: 'black-detail', ingredient: 'black-raisins', left: 90, top: 78, width: 8, rotation: -25, layer: 'background', drift: 6, duration: 1.8, desktopOnly: true },
]

const mixScene: readonly IngredientPlacement[] = [
  { id: 'mix-almond', ingredient: 'almond', left: 15, top: 68, width: 23, rotation: -32, layer: 'foreground', drift: 8, duration: 1.88 },
  { id: 'mix-cashew', ingredient: 'cashew', left: 85, top: 65, width: 22, rotation: 27, layer: 'foreground', drift: -8, duration: 2.08 },
  { id: 'mix-date', ingredient: 'date', left: 8, top: 40, width: 16, rotation: -34, layer: 'background', drift: 5, duration: 1.92 },
  { id: 'mix-pumpkin-seeds', ingredient: 'pumpkin-seeds', left: 29, top: 20, width: 10, rotation: 38, layer: 'background', drift: -5, duration: 1.73, desktopOnly: true },
  { id: 'mix-sunflower-seeds', ingredient: 'sunflower-seeds', left: 76, top: 24, width: 9, rotation: -20, layer: 'background', drift: 4, duration: 1.96, desktopOnly: true },
  { id: 'mix-golden-raisins', ingredient: 'golden-raisins', left: 91, top: 43, width: 12, rotation: 32, layer: 'background', drift: 5, duration: 1.8 },
  { id: 'mix-black-raisins', ingredient: 'black-raisins', left: 74, top: 84, width: 11, rotation: -24, layer: 'background', drift: -4, duration: 1.65 },
  { id: 'mix-pumpkin-seeds-mobile', ingredient: 'pumpkin-seeds', left: 5, top: 20, width: 10, rotation: -43, layer: 'background', drift: -5, duration: 1.73, mobileOnly: true },
  { id: 'mix-sunflower-seeds-mobile', ingredient: 'sunflower-seeds', left: 95, top: 20, width: 9, rotation: 32, layer: 'background', drift: 6, duration: 1.9, mobileOnly: true },
]

export function getProductIngredientScene(productId: string): readonly IngredientPlacement[] {
  if (productId === 'dates-treasure') return datesScene
  if (productId !== 'all-treasure-mix') return []

  return mixScene
}
