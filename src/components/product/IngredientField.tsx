import type { CSSProperties } from 'react'
import { ingredientImages, type IngredientPlacement } from '../../data/ingredientScenes'

interface FloatingIngredientProps {
  placement: IngredientPlacement
}

function FloatingIngredient({ placement }: FloatingIngredientProps) {
  const image = ingredientImages[placement.ingredient]
  const position = {
    '--ingredient-x': `${placement.left}%`,
    '--ingredient-y': `${placement.top}%`,
    '--ingredient-width': `${placement.width}%`,
    '--ingredient-angle': `${placement.rotation}deg`,
  } as CSSProperties

  return (
    <div
      className={`floating-ingredient floating-ingredient--${placement.layer}${placement.desktopOnly ? ' floating-ingredient--desktop' : ''}`}
      style={position}
      data-ingredient
      data-layer={placement.layer}
      data-drift={placement.drift}
      data-duration={placement.duration}
    >
      <div data-ingredient-depth>
        <div data-ingredient-float>
          <div data-ingredient-tilt>
            <img
              src={import.meta.env.BASE_URL + `images/ingredients/${placement.ingredient}.webp`}
              alt=""
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

interface IngredientFieldProps {
  placements: readonly IngredientPlacement[]
  appearance?: 'hero' | 'product'
}

export function IngredientField({ placements, appearance = 'product' }: IngredientFieldProps) {
  if (!placements.length) return null

  return (
    <div className={`ingredient-field ingredient-field--${appearance}`} aria-hidden="true" data-ingredient-field>
      {placements.map((placement) => (
        <FloatingIngredient key={placement.id} placement={placement} />
      ))}
    </div>
  )
}
