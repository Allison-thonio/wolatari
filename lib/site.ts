import type { Metadata } from 'next'

export const SITE_NAME = 'Wolatari Multipurpose Farms'

export function getSiteUrl(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ||
    'http://127.0.0.1:3000'

  try {
    return new URL(raw)
  } catch {
    return new URL('http://127.0.0.1:3000')
  }
}

export function buildPageMetadata({
  title,
  description,
  canonical,
}: {
  title: string
  description: string
  canonical?: string
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`
  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: 'website',
      locale: 'en_NG',
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: canonical,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
  }
}
