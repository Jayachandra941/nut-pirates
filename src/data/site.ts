interface SiteLink {
  label: string
  href: string
}

export const brand = {
  name: 'NUT PIRATES',
  tagline: 'Your Daily Dose of Treasure',
}

export const navigation: readonly SiteLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Our Treasures', href: '#our-treasures' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Contact', href: '#contact' },
]

export const contactLinks: readonly SiteLink[] = [
  { label: 'hello@nutpirates.com', href: 'mailto:hello@nutpirates.com' },
]
