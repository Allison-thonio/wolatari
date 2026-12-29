import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { OutletSelector } from '@/components/shared/outlet-selector'
import { ProductCard } from '@/components/shared/product-card'
import { getPublicAvailability, resolveAvailability } from '@/lib/availability'
import { getOutlets, getProducts } from '@/lib/data'
import { getSelectedOutlet } from '@/lib/outlet-cookie'
import { buildPageMetadata } from '@/lib/site'

export const metadata = buildPageMetadata({
  title: 'Shop',
  description: 'Browse poultry, fish and eggs from Wolatari Multipurpose Farms in Bayelsa. Contact an outlet to confirm current prices and availability.',
  canonical: '/shop',
})

const categories = [
  { slug: 'all', label: 'All products' },
  { slug: 'poultry', label: 'Poultry' },
  { slug: 'fish', label: 'Fish' },
  { slug: 'eggs', label: 'Eggs' },
]

export default async function ShopPage() {
  const [products, outlets, availabilityRows] = await Promise.all([
    getProducts(),
    getOutlets(),
    getPublicAvailability(),
  ])
  const selectedOutlet = await getSelectedOutlet(outlets)

  return (
    <main className="site-shell page-section">
      <div className="page-intro">
        <h1>Browse what&apos;s on the farm.</h1>
        <p>Prices and outlet availability are confirmed by phone or WhatsApp. Items without a listed price are shown as “Call for price”.</p>
      </div>
      <div className="shop-toolbar">
        <nav className="category-filter" aria-label="Filter products by category">
          {categories.map((category) => (
            <Link key={category.slug} href={category.slug === 'all' ? '/shop' : `/shop/${category.slug}`} aria-current={category.slug === 'all' ? 'page' : undefined}>
              {category.label}
            </Link>
          ))}
        </nav>
        {selectedOutlet && (
          <OutletSelector
            outlets={outlets.map((outlet) => ({ slug: outlet.slug, name: outlet.data.name }))}
            selectedSlug={selectedOutlet.slug}
          />
        )}
      </div>
      {products.length > 0 ? (
        <div className="product-grid shop-grid">
          {products.map((product) => (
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
      ) : (
        <div className="empty-catalogue"><p>The catalogue is being updated.</p><Link href="/outlets">Contact an outlet <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
      )}
    </main>
  )
}
