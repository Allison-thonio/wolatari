import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { MobileProductCard } from '@/components/mobile/mobile-product-card'
import { MobileShopToolbar } from '@/components/mobile/mobile-shop-toolbar'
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

  const outletOptions = outlets.map((outlet) => ({
    slug: outlet.slug,
    name: outlet.data.name,
    area: outlet.data.address.split(',').pop()?.trim() || outlet.data.address,
  }))

  return (
    <main className="site-shell page-section">
      <div className="page-intro">
        <h1>Browse what&apos;s on the farm.</h1>
        <p>Prices and outlet availability are confirmed by phone or WhatsApp. Items without a listed price are shown as “Call for price”.</p>
      </div>
      {selectedOutlet && (
        <MobileShopToolbar
          activeCategory="all"
          outlets={outletOptions}
          selectedOutlet={outletOptions.find((o) => o.slug === selectedOutlet.slug) ?? outletOptions[0]}
        />
      )}
      <div className="desktop-only shop-toolbar">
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
        <>
          <div className="desktop-only product-grid shop-grid">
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
          <div className="mobile-only m-product-grid">
            {products.map((product) => (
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
        </>
      ) : (
        <div className="empty-catalogue"><p>No products are listed yet.</p><Link href="/outlets">Contact an outlet <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
      )}
    </main>
  )
}
