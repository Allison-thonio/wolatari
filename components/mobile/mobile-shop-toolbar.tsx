'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronDown, MapPin } from 'lucide-react'
import { setSelectedOutlet } from '@/app/actions/outlet'
import { MobileBottomSheet } from '@/components/mobile/mobile-bottom-sheet'

type OutletItem = { slug: string; name: string; area: string }

const CATEGORIES = [
  { slug: 'all', label: 'All', href: '/shop' },
  { slug: 'poultry', label: 'Poultry', href: '/shop/poultry' },
  { slug: 'fish', label: 'Fish', href: '/shop/fish' },
  { slug: 'eggs', label: 'Eggs', href: '/shop/eggs' },
]

export function MobileShopToolbar({
  activeCategory,
  outlets,
  selectedOutlet,
}: {
  activeCategory: 'all' | 'poultry' | 'fish' | 'eggs'
  outlets: OutletItem[]
  selectedOutlet: OutletItem
}) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  function pickOutlet(slug: string) {
    setOpen(false)
    startTransition(async () => {
      await setSelectedOutlet(slug)
      router.refresh()
    })
  }

  return (
    <div className="mobile-only m-shop-sticky">
      <div className="m-chip-row" role="navigation" aria-label="Categories">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={cat.href}
            className="m-chip"
            aria-current={cat.slug === activeCategory ? 'page' : undefined}
          >
            {cat.label}
          </Link>
        ))}
        <button
          type="button"
          className="m-chip m-outlet-pill"
          disabled={isPending}
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
        >
          <MapPin aria-hidden="true" size={16} />
          <span>{selectedOutlet.slug === 'farm' ? 'Farm' : selectedOutlet.name.replace(/\s+Sales\s+Outlet$/i, '')}</span>
          <ChevronDown aria-hidden="true" size={16} />
        </button>
      </div>

      <MobileBottomSheet open={open} title="Choose an outlet" onClose={() => setOpen(false)}>
        <ul className="m-outlet-sheet-list">
          {outlets.map((outlet) => (
            <li key={outlet.slug}>
              <button
                type="button"
                className="m-outlet-sheet-item m-outlet-sheet-btn"
                aria-pressed={outlet.slug === selectedOutlet.slug}
                onClick={() => pickOutlet(outlet.slug)}
              >
                <div>
                  <strong>{outlet.name}</strong>
                  <span>{outlet.area}</span>
                </div>
                <span className="m-outlet-sheet-num">
                  {outlet.slug === selectedOutlet.slug ? 'Selected' : 'Choose'}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </MobileBottomSheet>
    </div>
  )
}
