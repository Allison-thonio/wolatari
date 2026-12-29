import Link from 'next/link'
import { ABOUT_CONTENT } from '@/content/pages'
import { buildPageMetadata } from '@/lib/site'

export const metadata = buildPageMetadata({
  title: 'About',
  description: ABOUT_CONTENT.metaDescription,
  canonical: '/about',
})

export default function AboutPage() {
  return (
    <main className="site-shell page-section legal-page">
      <h1>{ABOUT_CONTENT.title}</h1>
      <div className="legal-copy">
        {ABOUT_CONTENT.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          <Link href="/outlets">Visit or contact an outlet</Link> or{' '}
          <Link href="/shop">browse available products</Link>.
        </p>
      </div>
    </main>
  )
}
