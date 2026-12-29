import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MobileProductCard } from '@/components/mobile/mobile-product-card'
import { MobileShopToolbar } from '@/components/mobile/mobile-shop-toolbar'
import { OutletSelector } from '@/components/shared/outlet-selector'
import { ProductCard } from '@/components/shared/product-card'
import { getPublicAvailability, resolveAvailability } from '@/lib/availability'
import { getOutlets, getProducts } from '@/lib/data'
import { getSelectedOutlet } from '@/lib/outlet-cookie'
import { buildPageMetadata } from '@/lib/site'

const categoryLabels = {
  poultry: 'Poultry',
  fish: 'Fish',
  eggs: 'Eggs',
} as const

type Category = keyof typeof categoryLabels

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(categoryLabels).map((category) => ({ category }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  if (!Object.hasOwn(categoryLabels, category)) return { title: 'Shop' }
  const title = categoryLabels[category as Category]
  return buildPageMetadata({
    title,
    description: `Browse ${title.toLowerCase()} from Wolatari Multipurpose Farms. Contact an outlet to confirm price and availability.`,
    canonical: `/shop/${category}`,
  })
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  if (!Object.hasOwn(categoryLabels, category)) notFound()

  const selectedCategory = category as Category
  const [allProducts, outlets, availabilityRows] = await Promise.all([
    getProducts(),
    getOutlets(),
    getPublicAvailability(),
  ])
  const selectedOutlet = await getSelectedOutlet(outlets)
  const products = allProducts.filter((product) => product.data.category === selectedCategory)

  const outletOptions = outlets.map((outlet) => ({
    slug: outlet.slug,
    name: outlet.data.name,
    area: outlet.data.address.split(',').pop()?.trim() || outlet.data.address,
  }))

  return (
    <main className="site-shell page-section">
      <div className="breadcrumb desktop-only"><Link href="/shop">Shop</Link><span aria-hidden="true">/</span><span>{categoryLabels[selectedCategory]}</span></div>
      <div className="page-intro compact-intro">
        <h1>{categoryLabels[selectedCategory]} from our farm.</h1>
        <p>Ask an outlet to confirm current availability, format and price.</p>
      </div>
      {selectedOutlet && (
        <MobileShopToolbar
          activeCategory={selectedCategory}
          outlets={outletOptions}
          selectedOutlet={outletOptions.find((o) => o.slug === selectedOutlet.slug) ?? outletOptions[0]}
        />
      )}
      <div className="desktop-only shop-toolbar">
        <div className="category-filter" aria-label="Product categories">
          <Link href="/shop">All products</Link>
          {Object.entries(categoryLabels).map(([slug, label]) => (
            <Link key={slug} href={`/shop/${slug}`} aria-current={slug === selectedCategory ? 'page' : undefined}>{label}</Link>
          ))}
        </div>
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
        <div className="empty-catalogue"><p>No products are listed in this category yet.</p><Link href="/outlets">Ask an outlet</Link></div>
      )}
    </main>
  )
}
