'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { MessageCircle, Phone } from 'lucide-react'
import { setSelectedOutlet } from '@/app/actions/outlet'
import type { MobileOutlet } from '@/components/mobile/mobile-nav'
import { MobileBottomSheet } from '@/components/mobile/mobile-bottom-sheet'

function formatDisplayPhone(e164: string): string {
  const local = e164.startsWith('+234') ? `0${e164.slice(4)}` : e164
  return /^0\d{10}$/.test(local)
    ? `${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`
    : e164
}

export function MobileBottomBar({
  outlets,
  savedOutletSlug,
  basketCount = 0,
}: {
  outlets: MobileOutlet[]
  savedOutletSlug: string | null
  basketCount?: number
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [sheetMode, setSheetMode] = useState<'call' | 'whatsapp' | null>(null)
  const [keyboardOpen, setKeyboardOpen] = useState(false)

  useEffect(() => {
    const vv = window.visualViewport
    if (!vv) return
    function onResize() {
      if (!vv) return
      setKeyboardOpen(window.innerHeight - vv.height > 140)
    }
    vv.addEventListener('resize', onResize)
    return () => vv.removeEventListener('resize', onResize)
  }, [])

  // Hide on /order (contextual sticky submit) and on product detail pages (dedicated bar)
  const isOrderRoute = pathname === '/order'
  const isProductDetailRoute = /^\/shop\/[^/]+\/[^/]+$/.test(pathname)
  if (isOrderRoute || isProductDetailRoute || keyboardOpen) return null

  const savedOutlet = savedOutletSlug
    ? outlets.find((outlet) => outlet.slug === savedOutletSlug) ?? null
    : null

  async function rememberOutlet(slug: string) {
    await setSelectedOutlet(slug)
    router.refresh()
  }

  function renderOutletActions(mode: 'call' | 'whatsapp') {
    return (
      <ul className="m-outlet-sheet-list">
        {outlets.map((outlet) => {
          const waDigits = outlet.whatsappE164.replace(/\D/g, '')
          const waText = encodeURIComponent(
            `Hello, I would like to ask Wolatari ${outlet.name} about availability.`,
          )
          const href =
            mode === 'call'
              ? `tel:${outlet.phoneE164}`
              : `https://wa.me/${waDigits}?text=${waText}`
          return (
            <li key={outlet.slug}>
              <a
                href={href}
                target={mode === 'whatsapp' ? '_blank' : undefined}
                rel={mode === 'whatsapp' ? 'noopener noreferrer' : undefined}
                className="m-outlet-sheet-item"
                onClick={() => {
                  void rememberOutlet(outlet.slug)
                  setSheetMode(null)
                }}
              >
                <div>
                  <strong>{outlet.name}</strong>
                  <span>{outlet.area}</span>
                </div>
                <span className="m-outlet-sheet-num">
                  {mode === 'call' ? formatDisplayPhone(outlet.phoneE164) : 'WhatsApp'}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    )
  }

  const orderLabel = basketCount > 0 ? `Basket (${basketCount})` : 'Order now'
  const savedWaDigits = savedOutlet ? savedOutlet.whatsappE164.replace(/\D/g, '') : ''
  const savedWaHref = savedOutlet
    ? `https://wa.me/${savedWaDigits}?text=${encodeURIComponent(
        `Hello, I would like to ask Wolatari ${savedOutlet.name} about availability.`,
      )}`
    : ''

  return (
    <div className="mobile-only">
      <nav className="m-bottom-bar" aria-label="Quick actions">
        <Link href="/order" className="m-bottom-primary">
          {orderLabel}
        </Link>

        {savedOutlet ? (
          <a href={`tel:${savedOutlet.phoneE164}`} className="m-bottom-action">
            <Phone aria-hidden="true" size={20} />
            <span>Call</span>
          </a>
        ) : (
          <button
            type="button"
            className="m-bottom-action"
            onClick={() => setSheetMode('call')}
          >
            <Phone aria-hidden="true" size={20} />
            <span>Call</span>
          </button>
        )}

        {savedOutlet ? (
          <a
            href={savedWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="m-bottom-action"
          >
            <MessageCircle aria-hidden="true" size={20} />
            <span>WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            className="m-bottom-action"
            onClick={() => setSheetMode('whatsapp')}
          >
            <MessageCircle aria-hidden="true" size={20} />
            <span>WhatsApp</span>
          </button>
        )}
      </nav>

      <MobileBottomSheet
        open={sheetMode !== null}
        title={sheetMode === 'call' ? 'Call an outlet' : 'Message an outlet on WhatsApp'}
        onClose={() => setSheetMode(null)}
      >
        {sheetMode && renderOutletActions(sheetMode)}
      </MobileBottomSheet>
    </div>
  )
}
