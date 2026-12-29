import Link from 'next/link'
import { TERMS_CONTENT } from '@/content/pages'
import { buildPageMetadata } from '@/lib/site'

export const metadata = buildPageMetadata({
  title: 'Terms',
  description: TERMS_CONTENT.metaDescription,
  canonical: '/terms',
})

export default function TermsPage() {
  return (
    <main className="site-shell page-section legal-page">
      <h1>{TERMS_CONTENT.title}</h1>
      <div className="legal-copy">
        {TERMS_CONTENT.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          Read our <Link href="/privacy">Privacy notice</Link> or{' '}
          <Link href="/outlets">contact an outlet</Link>.
        </p>
      </div>
    </main>
  )
}
