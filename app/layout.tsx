import { Analytics } from '@vercel/analytics/next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { SiteFooter } from '@/components/shared/site-footer'
import { SiteHeader } from '@/components/shared/site-header'
import { MobileBottomBar } from '@/components/mobile/mobile-bottom-bar'
import { MobileNav } from '@/components/mobile/mobile-nav'
import { getOutlets } from '@/lib/data'
import { OUTLET_COOKIE_NAME } from '@/lib/outlet-cookie'
import { cookies } from 'next/headers'
import { getSiteUrl } from '@/lib/site'
import './globals.css'
import '@/components/mobile/mobile.css'

const displayFont = Cormorant_Garamond({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600'],
})

const bodyFont = DM_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: 'Wolatari Multipurpose Farms | Fresh from Yenagoa',
    template: '%s | Wolatari Multipurpose Farms',
  },
  description: 'Browse poultry, fish and eggs from Wolatari Multipurpose Farms in Bayelsa. Contact an outlet to confirm price and availability.',
  applicationName: 'Wolatari Multipurpose Farms',
  keywords: ['Wolatari Farms', 'Yenagoa farm', 'Bayelsa poultry', 'Bayelsa fish', 'catfish', 'broiler chicken'],
  alternates: {
    canonical: './',
  },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    siteName: 'Wolatari Multipurpose Farms',
    title: 'Wolatari Multipurpose Farms | Fresh from Yenagoa',
    description: 'Browse poultry, fish and eggs from Wolatari Multipurpose Farms in Bayelsa. Contact an outlet to confirm price and availability.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wolatari Multipurpose Farms | Fresh from Yenagoa',
    description: 'Browse poultry, fish and eggs from Wolatari Multipurpose Farms in Bayelsa. Contact an outlet to confirm price and availability.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#07261A',
  viewportFit: 'cover',
  userScalable: true,
}

function getOutletArea(address: string): string {
  const parts = address.split(',').map((p) => p.trim()).filter(Boolean)
  return parts[parts.length - 1] ?? address
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [outlets, cookieStore] = await Promise.all([getOutlets(), cookies()])
  const rawSavedOutlet = cookieStore.get(OUTLET_COOKIE_NAME)?.value
  const savedOutletSlug =
    rawSavedOutlet && outlets.some((outlet) => outlet.slug === rawSavedOutlet)
      ? rawSavedOutlet
      : null
  const mobileOutlets = outlets.map((outlet) => ({
    slug: outlet.slug,
    name: outlet.data.name,
    area: getOutletArea(outlet.data.address),
    phoneE164: outlet.data.phoneE164,
    whatsappE164: outlet.data.whatsappE164,
    hoursNote: outlet.data.hoursNote,
  }))

  return (
    <html lang="en" className="bg-background">
      <body className={`${displayFont.variable} ${bodyFont.variable} font-sans antialiased`}>
        <div className="desktop-only">
          <SiteHeader />
        </div>
        <MobileNav outlets={mobileOutlets} />
        {children}
        <SiteFooter />
        <MobileBottomBar outlets={mobileOutlets} savedOutletSlug={savedOutletSlug} />
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
