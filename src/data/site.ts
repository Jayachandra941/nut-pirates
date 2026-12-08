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

// Add approved contact and social destinations here when available.
export const contactLinks: readonly SiteLink[] = []
