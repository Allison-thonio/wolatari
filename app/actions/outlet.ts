'use server'

import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { getOutlets } from '@/lib/data'
import { OUTLET_COOKIE_MAX_AGE, OUTLET_COOKIE_NAME } from '@/lib/outlet-cookie'

export async function setSelectedOutlet(slug: string): Promise<{ ok: boolean }> {
  const outlets = await getOutlets()
  const valid = outlets.some((outlet) => outlet.slug === slug)
  if (!valid) return { ok: false }

  const cookieStore = await cookies()
  cookieStore.set(OUTLET_COOKIE_NAME, slug, {
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: OUTLET_COOKIE_MAX_AGE,
  })

  revalidatePath('/shop')
  revalidatePath('/shop/[category]', 'page')
  revalidatePath('/shop/[category]/[slug]', 'page')
  return { ok: true }
}
