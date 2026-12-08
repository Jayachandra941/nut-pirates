import { IngredientField } from '../components/product/IngredientField'
import { editorialIngredientScene } from '../data/ingredientScenes'

export function Ingredients() {
  return (
    <section id="ingredients" tabIndex={-1} aria-labelledby="ingredients-heading" className="story-transition story-transition--ingredients ingredient-chapter">
      <div data-story-seam className="story-seam" aria-hidden="true" />
      <figure className="ingredient-chapter__frame" data-reveal-group>
        <h2 id="ingredients-heading" className="chapter-display ingredient-chapter__title" data-reveal>
          <span>Good Things</span>{' '}<span>Inside.</span>
        </h2>
        <IngredientField placements={editorialIngredientScene} appearance="editorial" />
        <figcaption className="ingredient-chapter__caption">
          <span className="ingredient-chapter__label">
            <strong>All Treasure Mix</strong>
            <span>Seven ingredients, one mix.</span>
          </span>
          <span className="ingredient-chapter__note">Illustrative ingredient photography</span>
        </figcaption>
      </figure>
    </section>
  )
}
