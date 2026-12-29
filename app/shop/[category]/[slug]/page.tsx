import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Check, MessageCircle, Phone } from 'lucide-react'
import { getProductDescription } from '@/content/catalog'
import { MobileProductBar } from '@/components/mobile/mobile-product-bar'
import { OutletSelector } from '@/components/shared/outlet-selector'
import { PhotoPlaceholder } from '@/components/shared/photo-placeholder'
import { getPublicAvailability, resolveAvailability } from '@/lib/availability'
import { getOutlets, getProduct, getProducts } from '@/lib/data'
import { getSelectedOutlet } from '@/lib/outlet-cookie'
import { buildPageMetadata } from '@/lib/site'

const categoryLabels = { poultry: 'Poultry', fish: 'Fish', eggs: 'Eggs' } as const

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((product) => ({
    category: product.data.category,
    slug: product.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }): Promise<Metadata> {
  const { category, slug } = await params
  const product = await getProduct(slug)
  if (!product || product.data.category !== category) return { title: 'Product' }
  const description =
    getProductDescription(product.slug, product.data.description) ??
    `Contact a Wolatari outlet to check availability and price for ${product.data.name}.`
  return buildPageMetadata({
    title: product.data.name,
    description,
    canonical: `/shop/${category}/${slug}`,
  })
}

export default async function ProductPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params
  const [product, outlets, availabilityRows] = await Promise.all([
    getProduct(slug),
    getOutlets(),
    getPublicAvailability(),
  ])
  if (!product || product.data.category !== category) notFound()
  const selectedOutlet = await getSelectedOutlet(outlets)
  const availability = selectedOutlet
    ? resolveAvailability(availabilityRows, selectedOutlet.slug, selectedOutlet.data.name, product.slug)
    : undefined

  const description = getProductDescription(product.slug, product.data.description)
  const price = product.data.priceNgn === null
    ? 'Call for price'
    : `${new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(product.data.priceNgn)}${product.data.priceIsEstimate ? ' (estimate)' : ''}`
  const formatSummary = product.data.formats.length > 0 ? ` (${product.data.formats.join(' / ')})` : ''
  const whatsappText = encodeURIComponent(`Hello, I'd like to ask about ${product.data.name}${formatSummary}.`)
  const whatsappDigits = selectedOutlet ? selectedOutlet.data.whatsappE164.replace(/\D/g, '') : ''

  return (
    <main className="site-shell page-section product-detail-page">
      <div className="breadcrumb"><Link href="/shop">Shop</Link><span aria-hidden="true">/</span><Link href={`/shop/${category}`}>{categoryLabels[product.data.category]}</Link><span aria-hidden="true">/</span><span>{product.data.name}</span></div>
      <div className="product-detail-grid">
        <div className="product-detail-visual">
          {product.data.image ? (
            <Image src={product.data.image} alt={product.data.imageAlt || product.data.name} width={900} height={760} priority sizes="(max-width: 800px) 100vw, 50vw" />
          ) : (
            <PhotoPlaceholder kind={product.data.category} label="Farm photo coming soon" />
          )}
        </div>
        <div className="product-detail-copy">
          <p className="product-category">{categoryLabels[product.data.category]}</p>
          <h1>{product.data.name}</h1>
          {description && <p className="product-detail-description">{description}</p>}
          <p className="detail-price">{price}</p>
          {selectedOutlet && (
            <div className="product-outlet-row">
              <OutletSelector
                outlets={outlets.map((outlet) => ({ slug: outlet.slug, name: outlet.data.name }))}
                selectedSlug={selectedOutlet.slug}
              />
              {availability && (
                <span className={`detail-availability availability-${availability.state}`}>
                  {availability.label}
                </span>
              )}
            </div>
          )}
          <p className="detail-note">
            {product.data.priceNgn !== null && product.data.priceIsEstimate
              ? 'Listed price is an estimate. Final price, availability and format are confirmed by your chosen outlet.'
              : 'Availability, format and final price are confirmed by your chosen outlet.'}
          </p>
          {product.data.formats.length > 0 && (
            <div className="format-list">
              <h2>Formats to ask about</h2>
              {product.data.formats.map((format) => <span key={format}><Check aria-hidden="true" size={15} />{format}</span>)}
            </div>
          )}
          <div className="detail-actions">
            <Link href={`/order?product=${product.slug}`} className="button button-primary detail-cta">
              Order this item
            </Link>
            {selectedOutlet && (
              <div className="detail-contact-row">
                <a href={`tel:${selectedOutlet.data.phoneE164}`} className="button button-secondary">
                  <Phone aria-hidden="true" size={17} /> Call {selectedOutlet.data.name}
                </a>
                <a
                  href={`https://wa.me/${whatsappDigits}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary"
                >
                  <MessageCircle aria-hidden="true" size={17} /> WhatsApp
                </a>
              </div>
            )}
            <Link href={`/shop/${product.data.category}`} className="back-link"><ArrowLeft aria-hidden="true" size={15} /> Back to {categoryLabels[product.data.category]}</Link>
          </div>
        </div>
      </div>
      <MobileProductBar
        productSlug={product.slug}
        phoneE164={selectedOutlet?.data.phoneE164}
        whatsappHref={selectedOutlet ? `https://wa.me/${whatsappDigits}?text=${whatsappText}` : undefined}
      />
    </main>
  )
}
