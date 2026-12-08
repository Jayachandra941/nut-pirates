import type { RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { addCampaignMotion } from './campaignMotion'
import { addIngredientMotion } from './ingredientMotion'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const motionAllowed = '(prefers-reduced-motion: no-preference)'
const wideScreen = '(min-width: 48rem)'
const mouseDesktop = '(min-width: 64rem) and (hover: hover) and (pointer: fine)'

function reveal(
  trigger: HTMLElement,
  targets: HTMLElement[],
  from: gsap.TweenVars,
  revealed: WeakSet<HTMLElement>,
  duration: number,
) {
  if (!targets.length || revealed.has(trigger)) return

  const animation = gsap.from(targets, {
    ...from,
    duration,
    stagger: 0.09,
    ease: 'power2.out',
    paused: true,
    immediateRender: false,
    clearProps: 'transform,opacity',
  })

  ScrollTrigger.create({
    trigger,
    start: 'top 88%',
    once: true,
    onEnter: () => {
      revealed.add(trigger)
      animation.play()
    },
  })
}

function addPointerTilt(art: HTMLElement, selector: string, intensity = 1) {
  const layers = gsap.utils.toArray<HTMLElement>(selector, art)
  const tilt = layers.map((layer, index) => ({
    x: gsap.quickTo(layer, 'rotationX', { duration: 0.55, ease: 'power3.out' }),
    y: gsap.quickTo(layer, 'rotationY', { duration: 0.55, ease: 'power3.out' }),
    depth: index === 0 ? 1 : 0.76,
  }))

  let bounds: DOMRect | undefined

  function reset() {
    if (!bounds) return
    bounds = undefined
    for (const layer of tilt) {
      layer.x(0)
      layer.y(0)
    }
  }

  function move(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return
    bounds ??= art.getBoundingClientRect()
    const x = gsap.utils.clamp(-1, 1, (event.clientX - bounds.left) / bounds.width * 2 - 1)
    const y = gsap.utils.clamp(-1, 1, (event.clientY - bounds.top) / bounds.height * 2 - 1)

    for (const layer of tilt) {
      layer.x(-y * 4 * layer.depth * intensity)
      layer.y(x * 6 * layer.depth * intensity)
    }
  }

  art.addEventListener('pointermove', move, { passive: true })
  art.addEventListener('pointerleave', reset)
  art.addEventListener('pointercancel', reset)
  window.addEventListener('resize', reset)
  window.addEventListener('scroll', reset, { passive: true })
  window.addEventListener('blur', reset)

  return () => {
    art.removeEventListener('pointermove', move)
    art.removeEventListener('pointerleave', reset)
    art.removeEventListener('pointercancel', reset)
    window.removeEventListener('resize', reset)
    window.removeEventListener('scroll', reset)
    window.removeEventListener('blur', reset)
  }
}

export function useShowcaseMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = scope.current
    if (!root) return

    const select = gsap.utils.selector(root)
    const intro = root.querySelector<HTMLElement>('#home')
    const hero = root.querySelector<HTMLElement>('[data-hero-art]')
    const navigation = root.previousElementSibling?.querySelector('[data-hero-navigation]')
    const ingredientFields = gsap.utils.toArray<HTMLElement>('[data-ingredient-field]', root)
    const revealed = new WeakSet<HTMLElement>()
    const media = gsap.matchMedia(root)
    let entrancePlayed = false
    let disposed = false

    media.add({ motion: motionAllowed, wide: wideScreen, dense: '(min-width: 64rem)' }, (context) => {
      const { motion, wide } = context.conditions ?? {}
      if (!motion) return

      if (!entrancePlayed && intro) {
        entrancePlayed = true
        const { hash } = window.location
        const { top, bottom } = intro.getBoundingClientRect()
        if ((!hash || hash === '#home' || hash === '#main-content') && top < window.innerHeight && bottom > 0) {
          const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } })
          if (navigation) {
            entrance.from(navigation, {
              y: -9,
              opacity: 0.65,
              duration: 0.6,
              clearProps: 'transform,opacity',
            }, 0)
          }
          entrance
            .from(select('[data-hero-copy]'), {
              y: wide ? 17 : 9,
              opacity: 0.55,
              duration: wide ? 0.7 : 0.48,
              stagger: wide ? 0.075 : 0.045,
              clearProps: 'transform,opacity',
            }, 0.08)
            .from(select('[data-hero-packet]'), {
              y: wide ? 38 : 14,
              rotation: wide ? -5 : -2,
              scale: wide ? 0.94 : 0.97,
              opacity: 0.65,
              duration: wide ? 0.92 : 0.52,
              stagger: 0.1,
              clearProps: 'transform,opacity',
            }, 0.2)
            .from(select('[data-hero-support]'), {
              y: 9,
              opacity: 0.65,
              duration: 0.54,
              clearProps: 'transform,opacity',
            }, wide ? 0.68 : 0.49)
            .to(select('[data-hero-arrow]'), {
              y: 4,
              duration: 0.46,
              ease: 'sine.inOut',
              repeat: 1,
              yoyo: true,
              clearProps: 'transform',
            }, 1.27)

          if (wide) {
            // One gentle rise and return keeps the artwork still once the entrance settles.
            gsap.to(select('[data-hero-float]'), {
              y: (index: number) => index === 0 ? -7 : -5,
              rotation: (index: number) => index === 0 ? -1.25 : 1,
              delay: 0.45,
              stagger: 0.12,
              duration: 2.05,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: 1,
              clearProps: 'transform',
            })
          }
        }
      }

      if (intro) {
        gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: intro, start: 0, end: 'bottom top', scrub: true },
        })
          .to(select('[data-hero-type-depth]'), { y: wide ? -96 : -31 }, 0)
          .to(select('[data-hero-pack-depth]'), {
            y: (index: number) => (index === 0 ? -1 : -0.7) * (wide ? 60 : 20),
            rotation: (index: number) => (index === 0 ? -1 : 1) * (wide ? 3 : 1),
          }, 0)
      }

      for (const field of ingredientFields) addIngredientMotion(field, Boolean(wide))

      for (const group of select('[data-reveal-group]')) {
        const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]', group)
        reveal(group, targets, { y: wide ? 16 : 8, opacity: 0.6 }, revealed, wide ? 0.65 : 0.42)
      }

      for (const feature of select('[data-product-feature]')) {
        addCampaignMotion(feature, Boolean(wide))
      }
    })

    media.add(`${motionAllowed} and ${mouseDesktop}`, () => {
      const cleanup = ingredientFields.map((field) => {
        const stage = field.parentElement
        return stage ? addPointerTilt(stage, '[data-ingredient-tilt]', 0.8) : undefined
      })
      if (hero) cleanup.push(addPointerTilt(hero, '[data-hero-tilt]'))
      return () => cleanup.forEach((dispose) => dispose?.())
    })

    document.fonts.ready.then(() => {
      if (!disposed && window.matchMedia(motionAllowed).matches) ScrollTrigger.refresh()
    })

    return () => {
      disposed = true
      media.revert()
    }
  }, { scope })
}
