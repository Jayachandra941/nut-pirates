export const ingredientImages = {
  date: { width: 320, height: 192 },
  almond: { width: 300, height: 173 },
  cashew: { width: 256, height: 221 },
  'pumpkin-seeds': { width: 176, height: 122 },
  'sunflower-seeds': { width: 192, height: 206 },
  'golden-raisins': { width: 224, height: 217 },
  'black-raisins': { width: 224, height: 203 },
  walnut: { width: 300, height: 292 },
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
  { id: 'right-walnut', ingredient: 'walnut', left: 92, top: 65, width: 18, rotation: 21, layer: 'foreground', drift: -11, duration: 2.08 },
  { id: 'lower-almond', ingredient: 'almond', left: 14, top: 82, width: 19, rotation: 38, layer: 'foreground', drift: -8, duration: 1.73 },
  { id: 'upper-raisin', ingredient: 'golden-raisins', left: 94, top: 12, width: 8, rotation: -20, layer: 'background', drift: 6, duration: 1.96 },
  { id: 'far-pumpkin', ingredient: 'pumpkin-seeds', left: 23, top: 13, width: 11, rotation: -47, layer: 'background', drift: 12, duration: 1.55, desktopOnly: true },
  { id: 'high-sunflower', ingredient: 'sunflower-seeds', left: 43, top: 4, width: 8, rotation: 32, layer: 'background', drift: -9, duration: 1.8, desktopOnly: true },
  { id: 'right-raisin', ingredient: 'black-raisins', left: 94, top: 33, width: 9, rotation: -12, layer: 'background', drift: -7, duration: 1.53, desktopOnly: true },
  { id: 'deep-pumpkin', ingredient: 'pumpkin-seeds', left: 80, top: 88, width: 9, rotation: 47, layer: 'background', drift: 6, duration: 1.73, desktopOnly: true },
]

// Populate in display order only after the final All Treasure Mix formulation is approved.
const approvedMixIngredients: readonly IngredientId[] = []

export function getProductIngredientScene(productId: string): readonly IngredientPlacement[] {
  if (productId === 'dates-treasure') return datesScene
  if (productId !== 'all-treasure-mix') return []

  return brandIngredientScene.flatMap((slot, index) => {
    const ingredient = approvedMixIngredients[index]
    return ingredient ? [{ ...slot, ingredient }] : []
  })
}
