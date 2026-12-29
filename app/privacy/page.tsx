import type { Metadata } from 'next'
import Link from 'next/link'

import { buildPageMetadata } from '@/lib/site'

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy',
  description: 'How orders and contact details are handled on the Wolatari Farms website.',
  canonical: '/privacy',
})

export default function PrivacyPage() {
  return (
    <main className="site-shell page-section legal-page">
      <h1>Your enquiry stays in your hands.</h1>
      <div className="legal-copy">
        <p>This website does not submit or store the details entered into the enquiry form. When you choose to continue, your device opens WhatsApp with a message addressed to the outlet you selected. You can review or edit the message before sending it.</p>
        <p>If you send the message, WhatsApp and the selected outlet will handle it under their own privacy practices. The farm may use the contact details in your message to respond to your enquiry.</p>
        <p>Product availability and prices are confirmed directly by an outlet. Do not include sensitive personal or financial information in an enquiry.</p>
        <p>When hosted on Vercel, this website may collect privacy-friendly, cookieless aggregate page-view analytics to help monitor site performance and reliability.</p>
        <p>For questions about an enquiry, <Link href="/outlets">contact an outlet</Link>.</p>
      </div>
    </main>
  )
}
