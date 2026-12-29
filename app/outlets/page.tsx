import type { Metadata } from 'next'
import { MobileOutletCard } from '@/components/mobile/mobile-outlet-card'
import { OutletCard } from '@/components/shared/outlet-card'
import { getOutlets } from '@/lib/data'
import { buildPageMetadata } from '@/lib/site'

export const metadata: Metadata = buildPageMetadata({
  title: 'Outlets',
  description: 'Find Wolatari Multipurpose Farms in Elebele, Azikoro and Otueke. Call or WhatsApp an outlet to confirm directions and product availability.',
  canonical: '/outlets',
})

export default async function OutletsPage() {
  const outlets = await getOutlets()

  return (
    <main className="site-shell page-section">
      <div className="page-intro">
        <h1>Find a Wolatari outlet.</h1>
        <p>Call or message the outlet before visiting to confirm product availability and collection details.</p>
      </div>
      <div className="desktop-only outlet-grid outlet-grid-page">
        {outlets.map((outlet) => <OutletCard key={outlet.slug} outlet={outlet} />)}
      </div>
      <div className="mobile-only m-outlet-list">
        {outlets.map((outlet) => <MobileOutletCard key={outlet.slug} outlet={outlet} />)}
      </div>
    </main>
  )
}
