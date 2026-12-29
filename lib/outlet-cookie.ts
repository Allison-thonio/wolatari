import { cookies } from 'next/headers'
import type { OutletEntry } from '@/lib/data'

export const OUTLET_COOKIE_NAME = 'wolatari_outlet'
export const OUTLET_COOKIE_MAX_AGE = 60 * 60 * 24 * 180

export async function getSelectedOutlet(outlets: OutletEntry[]): Promise<OutletEntry | null> {
  if (outlets.length === 0) return null
  const cookieStore = await cookies()
  const rawSlug = cookieStore.get(OUTLET_COOKIE_NAME)?.value
  const matched = rawSlug ? outlets.find((outlet) => outlet.slug === rawSlug) : undefined
  return matched ?? outlets.find((outlet) => outlet.data.kind === 'farm') ?? outlets[0]
}
