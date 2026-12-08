import type { PackageImage } from '../types/product'

export const heroImageSizes =
  '(min-width: 64rem) min(24.75vw, 36svh, 23.4rem), (min-width: 48rem) and (max-height: 39.99rem) min(24.75vw, 36svh), (min-width: 34rem) 15.7rem, 46vw'

export function packageSources(image: PackageImage, base: string) {
  return {
    src: base + image.path,
    srcSet: [...image.smaller, image]
      .map(({ path, width }) => `${base}${path} ${width}w`)
      .join(', '),
  }
}
