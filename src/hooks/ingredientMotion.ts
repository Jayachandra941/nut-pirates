import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function addIngredientMotion(
  field: HTMLElement,
  wide: boolean,
  played: WeakSet<HTMLElement>,
  heroEntrance?: gsap.core.Timeline,
) {
  const ingredients = gsap.utils.toArray<HTMLElement>('[data-ingredient]', field)
    .filter((ingredient) => ingredient.getClientRects().length > 0)
  if (!ingredients.length) return

  const parallax = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: field, start: 'top bottom', end: 'bottom top', scrub: true },
  })
  const isHero = field.classList.contains('ingredient-field--hero')
  const entrance = isHero
    ? heroEntrance
    : played.has(field) ? undefined : gsap.timeline({ paused: true })

  ingredients.forEach((ingredient, index) => {
    const depth = ingredient.querySelector('[data-ingredient-depth]')
    const float = ingredient.querySelector('[data-ingredient-float]')
    if (!depth || !float) return

    const foreground = ingredient.dataset.layer === 'foreground'
    const drift = Number(ingredient.dataset.drift)
    const distance = (foreground ? 1.5 : 0.8) * (wide ? 1 : 0.42) * drift
    parallax.fromTo(depth, { y: -distance }, { y: distance, duration: 1 }, 0)
    if (!entrance) return

    const at = (isHero ? 0.32 : 0) + index * (wide ? 0.055 : 0.045)
    entrance.fromTo(float,
      { opacity: isHero ? 0.58 : 1, scale: 0.94 },
      {
        opacity: 1,
        scale: 1,
        duration: wide ? 0.58 : 0.38,
        immediateRender: isHero,
        ease: 'power2.out',
        ...(wide ? {} : { clearProps: 'transform,opacity' }),
      },
      at,
    )
    if (wide) {
      entrance.to(float, {
        y: -Math.abs(drift),
        rotationZ: drift * 0.45,
        duration: Number(ingredient.dataset.duration),
        repeat: 1,
        yoyo: true,
        ease: 'sine.inOut',
        clearProps: 'transform,opacity',
      }, at)
    }
  })

  if (!isHero && entrance) {
    ScrollTrigger.create({
      trigger: field,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        played.add(field)
        entrance.play()
      },
    })
  }
}
