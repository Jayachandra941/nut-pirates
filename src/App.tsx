import { SiteFooter } from './components/layout/SiteFooter'
import { SiteLayout } from './components/layout/SiteLayout'
import { BrandIntro } from './sections/BrandIntro'
import { BrandStory } from './sections/BrandStory'
import { Ingredients } from './sections/Ingredients'
import { ProductShowcase } from './sections/ProductShowcase'

export default function App() {
  return (
    <SiteLayout footer={<SiteFooter />}>
      <BrandIntro />
      <ProductShowcase />
      <Ingredients />
      <BrandStory />
    </SiteLayout>
  )
}
