import Link from 'next/link'
import { MessageCircle, Phone } from 'lucide-react'

export function MobileProductBar({
  productSlug,
  phoneE164,
  whatsappHref,
}: {
  productSlug: string
  phoneE164?: string
  whatsappHref?: string
}) {
  return (
    <nav className="mobile-only m-bottom-bar m-product-bar" aria-label="Product actions">
      <Link href={`/order?product=${productSlug}`} className="m-bottom-primary">
        Order
      </Link>
      {phoneE164 ? (
        <a href={`tel:${phoneE164}`} className="m-bottom-action">
          <Phone aria-hidden="true" size={20} />
          <span>Call</span>
        </a>
      ) : null}
      {whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="m-bottom-action"
        >
          <MessageCircle aria-hidden="true" size={20} />
          <span>WhatsApp</span>
        </a>
      ) : null}
    </nav>
  )
}
