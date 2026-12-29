import Image from 'next/image'
import Link from 'next/link'
import type { ResolvedAvailability } from '@/lib/availability'
import type { ProductEntry } from '@/lib/data'

const currency = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
})

// REPLACE WITH REAL PHOTO: Provide 4:5 portrait crops (AVIF/WebP, 480/720/960 srcset)
// for each product entry once supplied by the owners.
export function MobileProductCard({
  product,
  availability,
}: {
  product: ProductEntry
  availability?: ResolvedAvailability
}) {
  const { data, slug } = product
  const href = `/shop/${data.category}/${slug}`
  const price =
    data.priceNgn === null
      ? 'Call for price'
      : `${currency.format(data.priceNgn)}${data.priceIsEstimate ? ' est.' : ''}`

  return (
    <article className={`m-product-card${availability?.state === 'unavailable' ? ' is-unavailable' : ''}`}>
      <div className="m-product-media" aria-hidden="true">
        {data.image ? (
          <Image
            src={data.image}
            alt=""
            fill
            sizes="(max-width: 767px) 46vw, 33vw"
          />
        ) : (
          <div className="m-product-placeholder">
            <span>{data.category}</span>
          </div>
        )}
      </div>

      <div className="m-product-body">
        <h3 className="m-product-title">
          <Link href={href} className="m-product-link" aria-label={`View ${data.name}`}>
            {data.name}
          </Link>
        </h3>
        {data.formats.length > 0 && (
          <div className="m-format-chips" aria-hidden="true">
            {data.formats.map((format) => (
              <span key={format}>{format}</span>
            ))}
          </div>
        )}
        <p className="m-product-price">{price}</p>
        {availability && (
          <p className={`m-product-status availability-${availability.state}`}>
            {availability.label}
          </p>
        )}
      </div>
    </article>
  )
}
