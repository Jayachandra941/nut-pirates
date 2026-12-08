import type { PackageImage } from '../types/product'

export const heroImageSizes =
  '(min-width: 78rem) 16rem, (min-width: 48rem) 20vw, (min-width: 34rem) 14.6rem, (min-width: 31.25rem) 43.24vw, calc(47vw - 1.175rem)'

export function packageSources(image: PackageImage, base: string) {
  return {
    src: base + image.path,
    srcSet: [...image.smaller, image]
      .map(({ path, width }) => `${base}${path} ${width}w`)
      .join(', '),
  }
}
