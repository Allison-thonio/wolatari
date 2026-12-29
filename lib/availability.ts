export type AvailabilityState = 'available' | 'unavailable' | 'low' | 'unknown'

export type PublicAvailabilityRow = {
  outletSlug: string
  productSlug: string
  format?: string | null
  state: Exclude<AvailabilityState, 'unknown'>
}

export type ResolvedAvailability = {
  state: AvailabilityState
  label: string
}

export function getOutletShortName(slug: string, name: string): string {
  if (slug === 'farm') return 'the farm'
  return name.replace(/\s+Sales\s+Outlet$/i, '').trim()
}

/**
 * Placeholder reader for `public_availability`.
 * No Supabase database / env vars are configured in this repository yet, so this
 * returns an empty array and every product/outlet pair safely resolves to
 * "Ask <outlet>" (never assumed available).
 */
export async function getPublicAvailability(): Promise<PublicAvailabilityRow[]> {
  return []
}

export function resolveAvailability(
  rows: PublicAvailabilityRow[],
  outletSlug: string,
  outletName: string,
  productSlug: string,
): ResolvedAvailability {
  const shortName = getOutletShortName(outletSlug, outletName)
  const matching = rows.filter(
    (row) => row.outletSlug === outletSlug && row.productSlug === productSlug,
  )

  if (matching.length === 0) {
    return {
      state: 'unknown',
      label: shortName === 'the farm' ? 'Ask the farm' : `Ask ${shortName}`,
    }
  }

  if (matching.some((row) => row.state === 'available')) {
    return {
      state: 'available',
      label: shortName === 'the farm' ? 'Available at the farm' : `Available at ${shortName}`,
    }
  }

  if (matching.some((row) => row.state === 'low')) {
    return {
      state: 'low',
      label: shortName === 'the farm' ? 'Limited at the farm' : `Limited at ${shortName}`,
    }
  }

  return {
    state: 'unavailable',
    label: shortName === 'the farm' ? 'Not available at the farm' : `Not available at ${shortName}`,
  }
}
