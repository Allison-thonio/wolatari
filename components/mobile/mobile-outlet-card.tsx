import { MapPin, MessageCircle, Phone } from 'lucide-react'
import type { OutletEntry } from '@/lib/data'

export function MobileOutletCard({ outlet }: { outlet: OutletEntry }) {
  const { data } = outlet
  const whatsappDigits = data.whatsappE164.replace(/\D/g, '')
  const message = encodeURIComponent(`Hello, I would like to ask Wolatari ${data.name} about availability.`)
  const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(data.address)}`

  return (
    <article className="m-outlet-card">
      <div className="m-outlet-card-head">
        <h3>{data.name}</h3>
        <p className="m-outlet-address">{data.address}</p>
        <p className="m-outlet-hours">{data.hoursNote || 'Hours coming soon'}</p>
      </div>
      <div className="m-outlet-btn-row">
        <a href={`tel:${data.phoneE164}`} className="m-outlet-btn m-outlet-btn-primary">
          <Phone aria-hidden="true" size={18} />
          <span>Call</span>
        </a>
        <a
          href={`https://wa.me/${whatsappDigits}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="m-outlet-btn"
        >
          <MessageCircle aria-hidden="true" size={18} />
          <span>WhatsApp</span>
        </a>
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="m-outlet-btn m-outlet-btn-wide"
        >
          <MapPin aria-hidden="true" size={18} />
          <span>Directions</span>
        </a>
      </div>
    </article>
  )
}
