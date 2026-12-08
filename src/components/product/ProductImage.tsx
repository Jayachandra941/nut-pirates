import type { PackageImage } from '../../types/product'
import { packageSources } from '../../utils/packageImages'

interface ProductImageProps {
  image: PackageImage
  alt: string
  sizes: string
  className?: string
  loading?: 'eager' | 'lazy'
}

export function ProductImage({
  image,
  alt,
  sizes,
  className = '',
  loading = 'lazy',
}: ProductImageProps) {
  return (
    <img
      {...packageSources(image, import.meta.env.BASE_URL)}
      sizes={sizes}
      alt={alt}
      width={image.width}
      height={image.height}
      loading={loading}
      fetchPriority={loading === 'eager' ? 'high' : undefined}
      decoding="async"
      className={`block h-auto max-w-full object-contain ${className}`}
    />
  )
}
