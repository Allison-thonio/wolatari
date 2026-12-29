'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { MapPin } from 'lucide-react'
import { setSelectedOutlet } from '@/app/actions/outlet'

export type OutletOption = {
  slug: string
  name: string
}

export function OutletSelector({
  outlets,
  selectedSlug,
  label = 'Outlet',
}: {
  outlets: OutletOption[]
  selectedSlug: string
  label?: string
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function handleChange(nextSlug: string) {
    startTransition(async () => {
      await setSelectedOutlet(nextSlug)
      router.refresh()
    })
  }

  return (
    <label className="outlet-selector">
      <span className="outlet-selector-label">
        <MapPin aria-hidden="true" size={15} />
        <span>{label}</span>
      </span>
      <select
        value={selectedSlug}
        onChange={(event) => handleChange(event.target.value)}
        disabled={isPending}
        aria-busy={isPending}
      >
        {outlets.map((outlet) => (
          <option key={outlet.slug} value={outlet.slug}>
            {outlet.name}
          </option>
        ))}
      </select>
    </label>
  )
}
