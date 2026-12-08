import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function addIngredientMotion(field: HTMLElement, wide: boolean) {
  const ingredients = gsap.utils.toArray<HTMLElement>('[data-ingredient]', field)
    .filter((ingredient) => ingredient.getClientRects().length > 0)
  const parallax = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: field, start: 'top bottom', end: 'bottom top', scrub: true },
  })
  const entrance = gsap.timeline({ paused: true })

  ingredients.forEach((ingredient, index) => {
    const depth = ingredient.querySelector('[data-ingredient-depth]')
    const float = ingredient.querySelector('[data-ingredient-float]')
    if (!depth || !float) return

    const foreground = ingredient.dataset.layer === 'foreground'
    const drift = Number(ingredient.dataset.drift)
    const distance = (foreground ? 1.5 : 0.8) * (wide ? 1 : 0.45) * drift

    parallax.fromTo(depth, { y: -distance }, { y: distance, duration: 1 }, 0)
    entrance.fromTo(float,
      { opacity: 0.72, scale: 0.93 },
      { opacity: 1, scale: 1, duration: 0.55, immediateRender: false, ease: 'power2.out' },
      index * 0.09,
    )
    if (wide) {
      entrance.to(float, {
        y: -Math.abs(drift),
        rotationZ: drift * 0.5,
        duration: Number(ingredient.dataset.duration),
        repeat: 1,
        yoyo: true,
        ease: 'sine.inOut',
      }, index * 0.09)
    }
  })

  ScrollTrigger.create({
    trigger: field,
    start: 'top 85%',
    once: true,
    onEnter: () => entrance.play(),
  })
}
