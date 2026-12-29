import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { CategoryTile } from '@/components/shared/category-tile'
import { MobileHero } from '@/components/mobile/mobile-hero'
import { MobileOutletCard } from '@/components/mobile/mobile-outlet-card'
import { MobileProductCard } from '@/components/mobile/mobile-product-card'
import { OutletCard } from '@/components/shared/outlet-card'
import { PhotoPlaceholder } from '@/components/shared/photo-placeholder'
import { ProductCard } from '@/components/shared/product-card'
import { getPublicAvailability, resolveAvailability } from '@/lib/availability'
import { getOutlets, getProducts } from '@/lib/data'
import { getSelectedOutlet } from '@/lib/outlet-cookie'

const categories = [
  { category: 'poultry' as const, description: 'Broilers, old layers, turkey and gizzard' },
  { category: 'fish' as const, description: 'Catfish and fingerlings' },
  { category: 'eggs' as const, description: 'Eggs from our farm' },
]

export default async function HomePage() {
  const [products, outlets, availabilityRows] = await Promise.all([
    getProducts(),
    getOutlets(),
    getPublicAvailability(),
  ])
  const selectedOutlet = await getSelectedOutlet(outlets)

  return (
    <main>
      <MobileHero />
      <section className="desktop-only site-shell hero-section">
        <div className="hero-copy">
          <h1>Fresh from our farm in Yenagoa.</h1>
          <p className="hero-description">Find poultry, fish and eggs from Wolatari Multipurpose Farms. Ask your nearest outlet about today&apos;s availability and prices.</p>
          <div className="hero-actions">
            <Link href="/shop" className="button button-primary">Browse products</Link>
            <Link href="/outlets" className="button button-secondary">Call an outlet</Link>
          </div>
          <a href="#categories" className="hero-scroll">Explore the farm <ArrowDown aria-hidden="true" size={15} /></a>
        </div>
        <div className="hero-visual">
          <PhotoPlaceholder kind="farm" label="Farm photo coming soon" />
          <div className="hero-caption">
            <span>Wolatari Multipurpose Farms</span>
            <span>Elebele, Bayelsa</span>
          </div>
        </div>
      </section>

      <section className="categories-section" id="categories">
        <div className="site-shell">
          <div className="section-heading section-heading-row">
            <div>
              <h2>Good food, grown here.</h2>
            </div>
            <Link href="/shop" className="text-link">View all products <ArrowUpRight aria-hidden="true" size={17} /></Link>
          </div>
          <div className="category-grid">
            {categories.map((item, index) => (
              <CategoryTile
                key={item.category}
                category={item.category}
                description={item.description}
                className={`category-tile-${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {products.length > 0 && (
        <section className="site-shell featured-section">
          <div className="section-heading section-heading-row">
            <div>
              <h2>Ask about what you need.</h2>
            </div>
            <Link href="/shop" className="text-link">Browse the catalogue <ArrowUpRight aria-hidden="true" size={17} /></Link>
          </div>
          <div className="desktop-only product-grid">
            {products.slice(0, 3).map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                availability={
                  selectedOutlet
                    ? resolveAvailability(availabilityRows, selectedOutlet.slug, selectedOutlet.data.name, product.slug)
                    : undefined
                }
              />
            ))}
          </div>
          <div className="mobile-only m-product-grid">
            {products.slice(0, 4).map((product) => (
              <MobileProductCard
                key={product.slug}
                product={product}
                availability={
                  selectedOutlet
                    ? resolveAvailability(availabilityRows, selectedOutlet.slug, selectedOutlet.data.name, product.slug)
                    : undefined
                }
              />
            ))}
          </div>
        </section>
      )}

      <section className="ordering-section" id="ordering">
        <div className="site-shell ordering-inner">
          <div className="ordering-intro">
            <h2>Talk to the outlet. We&apos;ll take it from there.</h2>
            <p>Prices and availability can change. Send an order to your chosen outlet and confirm the details directly with the team.</p>
            <Link href="/order" className="button button-light">Start an order</Link>
          </div>
          <ol className="ordering-steps">
            <li><span>1</span><div><h3>Choose what you need</h3><p>Browse the products and pick an outlet.</p></div></li>
            <li><span>2</span><div><h3>Send a WhatsApp message</h3><p>Your order is prepared for the outlet you select.</p></div></li>
            <li><span>3</span><div><h3>Confirm the details</h3><p>The outlet can confirm price, availability and collection.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="site-shell outlets-section">
        <div className="section-heading section-heading-row">
          <div>
            <h2>Three places to reach us.</h2>
          </div>
          <Link href="/outlets" className="text-link">All outlet details <ArrowUpRight aria-hidden="true" size={17} /></Link>
        </div>
        <div className="desktop-only outlet-grid">
          {outlets.map((outlet) => <OutletCard key={outlet.slug} outlet={outlet} />)}
        </div>
        <div className="mobile-only m-outlet-list">
          {outlets.map((outlet) => <MobileOutletCard key={outlet.slug} outlet={outlet} />)}
        </div>
      </section>

      <section className="closing-cta">
        <div className="site-shell closing-inner">
          <div>
            <h2>Looking for something fresh?</h2>
          </div>
          <Link href="/order" className="button button-primary">Order now</Link>
        </div>
      </section>
    </main>
  )
}
