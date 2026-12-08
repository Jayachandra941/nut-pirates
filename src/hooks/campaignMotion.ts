import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function addCampaignMotion(section: HTMLElement, wide: boolean) {
  const type = section.querySelector('[data-product-type]')
  const pack = section.querySelector('[data-product-packet]')
  const float = section.querySelector('[data-product-float]')
  const wash = section.querySelector('[data-product-wash]')
  if (!type || !pack || !float || !wash) return

  const dark = section.classList.contains('product-feature-dark')
  const direction = dark ? 1 : -1
  const scroll = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
  })

  scroll
    .fromTo(type, { y: wide ? 39 : 16 }, { y: wide ? -52 : -20, duration: 1 }, 0)
    .fromTo(wash, { opacity: dark ? 0.58 : 0.84 }, { opacity: 0, duration: 0.52 }, 0)
    .fromTo(pack, {
      x: wide ? direction * 26 : 0,
      y: wide ? 54 : 23,
      rotation: direction * (wide ? 6 : 2),
      scale: wide ? 0.9 : 0.95,
    }, {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      duration: 0.52,
    }, 0)
    .to(pack, {
      x: wide ? direction * -10 : 0,
      y: wide ? -38 : -14,
      rotation: direction * (wide ? -2.5 : -1),
      scale: 0.98,
      duration: 0.48,
    }, 0.52)

  if (wide) {
    const drift = gsap.to(float, {
      y: -7,
      rotation: direction * 0.9,
      duration: 2.1,
      ease: 'sine.inOut',
      repeat: 1,
      yoyo: true,
      paused: true,
      clearProps: 'transform',
    })
    ScrollTrigger.create({
      trigger: section,
      start: 'top 74%',
      once: true,
      onEnter: () => drift.play(),
    })
  }
}
