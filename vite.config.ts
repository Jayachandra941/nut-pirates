import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite'
import { products } from './src/data/products.ts'
import { heroImageSizes, packageSources } from './src/utils/packageImages.ts'

const shareImage = 'images/brand/nut-pirates-logo.webp'

function pageHead(siteUrl: string | undefined): Plugin {
  let base = '/'
  const canonical = siteUrl ? new URL(siteUrl) : undefined
  if (canonical && (!['http:', 'https:'].includes(canonical.protocol) || canonical.search || canonical.hash)) {
    throw new Error('SITE_URL must be the public HTTP(S) page URL without a query or fragment.')
  }
  if (canonical && !canonical.pathname.endsWith('/')) canonical.pathname += '/'

  function meta(property: string, content: string): HtmlTagDescriptor {
    return { tag: 'meta', attrs: { property, content }, injectTo: 'head' }
  }

  return {
    name: 'nut-pirates-page-head',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml() {
      const preloads: HtmlTagDescriptor[] = products.map(({ image }) => ({
        tag: 'link',
        attrs: {
          rel: 'preload',
          as: 'image',
          type: 'image/webp',
          imagesrcset: packageSources(image, base).srcSet,
          imagesizes: heroImageSizes,
          fetchpriority: 'high',
        },
        injectTo: 'head',
      }))
      const imageUrl = canonical ? new URL(shareImage, canonical).href : base + shareImage

      return [
        ...preloads,
        ...(canonical ? [meta('og:url', canonical.href)] : []),
        meta('og:image', imageUrl),
        meta('og:image:type', 'image/webp'),
        meta('og:image:width', '1178'),
        meta('og:image:height', '912'),
        meta('og:image:alt', 'Nut Pirates seal with an illustrated pirate almond'),
      ]
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), pageHead(loadEnv(mode, process.cwd(), 'SITE_URL').SITE_URL)],
}))
