import type { CSSProperties } from 'react'
import { ingredientImages, type IngredientPlacement } from '../../data/ingredientScenes'

interface FloatingIngredientProps {
  placement: IngredientPlacement
  editorial: boolean
}

function FloatingIngredient({ placement, editorial }: FloatingIngredientProps) {
  const image = ingredientImages[placement.ingredient]
  const asset = `${import.meta.env.BASE_URL}images/ingredients/${placement.ingredient}`
  const responsive = image.width > 192
  const sizes = editorial
    ? `(max-width: 47.99rem) min(${placement.width * 1.5}vw, 9rem), min(${placement.width}vw, 17rem)`
    : placement.layer === 'foreground'
    ? '(max-width: 39.99rem) 3.5rem, (max-width: 63.99rem) 6rem, 7.5rem'
    : '(max-width: 47.99rem) 2.5rem, 4.5rem'
  const position = {
    '--ingredient-x': `${placement.left}%`,
    '--ingredient-y': `${placement.top}%`,
    '--ingredient-width': `${placement.width}%`,
    '--ingredient-angle': `${placement.rotation}deg`,
  } as CSSProperties

  return (
    <div
      className={`floating-ingredient floating-ingredient--${placement.layer}${placement.desktopOnly ? ' floating-ingredient--desktop' : ''}${placement.mobileOnly ? ' floating-ingredient--mobile' : ''}`}
      style={position}
      data-ingredient
      data-ingredient-id={placement.id}
      data-layer={placement.layer}
      data-drift={placement.drift}
      data-duration={placement.duration}
    >
      <div data-ingredient-depth>
        <div data-ingredient-float>
          <div data-ingredient-tilt>
            <img
              src={`${asset}.webp`}
              srcSet={responsive ? `${asset}-160.webp 160w, ${asset}.webp ${image.width}w` : undefined}
              sizes={responsive ? sizes : undefined}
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
  appearance?: 'hero' | 'product' | 'editorial'
}

export function IngredientField({ placements, appearance = 'product' }: IngredientFieldProps) {
  if (!placements.length) return null

  return (
    <div className={`ingredient-field ingredient-field--${appearance}`} aria-hidden="true" data-ingredient-field>
      {placements.map((placement) => (
        <FloatingIngredient key={placement.id} placement={placement} editorial={appearance === 'editorial'} />
      ))}
    </div>
  )
}
