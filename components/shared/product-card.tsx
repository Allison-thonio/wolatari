import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { ProductEntry } from '@/lib/data'
import type { ResolvedAvailability } from '@/lib/availability'
import { getProductDescription } from '@/content/catalog'
import { PhotoPlaceholder } from '@/components/shared/photo-placeholder'

const categoryNames = {
  poultry: 'Poultry',
  fish: 'Fish',
  eggs: 'Eggs',
}

const currency = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
})

export function ProductCard({
  product,
  availability,
}: {
  product: ProductEntry
  availability?: ResolvedAvailability
}) {
  const { data, slug } = product
  const href = `/shop/${data.category}/${slug}`
  const availabilityLabel = availability?.label ?? 'Ask the outlet'
  const availabilityState = availability?.state ?? 'unknown'
  const description = getProductDescription(slug, data.description)

  return (
    <article className={`product-card${availabilityState === 'unavailable' ? ' is-unavailable' : ''}`}>
      <div className="product-card-visual" aria-hidden="true">
        {data.image ? (
          <span className="product-image-wrap">
            <Image src={data.image} alt="" width={640} height={480} sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw" />
          </span>
        ) : (
          <PhotoPlaceholder kind={data.category} label="Farm photo coming soon" />
        )}
        {data.formats.length > 0 && (
          <span className="format-chip">{data.formats.join(' · ')}</span>
        )}
      </div>
      <div className="product-card-body">
        <div className="product-card-heading">
          <div>
            <p className="product-category">{categoryNames[data.category]}</p>
            <h3>
              <Link href={href} className="product-card-link" aria-label={`View ${data.name}`}>
                {data.name}
              </Link>
            </h3>
          </div>
          <span className="round-link" aria-hidden="true">
            <ArrowUpRight aria-hidden="true" size={18} />
          </span>
        </div>
        {description && <p className="product-description">{description}</p>}
        <div className="product-card-bottom">
          <span className="product-price">
            {data.priceNgn === null
              ? 'Call for price'
              : `${currency.format(data.priceNgn)}${data.priceIsEstimate ? ' (est.)' : ''}`}
          </span>
          <span className={`availability-note availability-${availabilityState}`}>
            {availabilityLabel}
          </span>
        </div>
      </div>
    </article>
  )
}
