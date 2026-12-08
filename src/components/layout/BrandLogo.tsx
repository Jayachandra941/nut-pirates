import { brand } from '../../data/site'

export function BrandLogo() {
  return (
    <span className="brand-logo">
      <img
        src={import.meta.env.BASE_URL + 'images/brand/nut-pirates-logo-160.webp'}
        width={160}
        height={124}
        alt={brand.name}
      />
    </span>
  )
}
