import Link from 'next/link'

// REPLACE WITH REAL PHOTO: Swap the decorative topographic surface for a portrait
// farm hero image (AVIF/WebP, 480/720/960 srcset, priority) once supplied by owners.
export function MobileHero() {
  return (
    <section className="mobile-only m-hero" aria-label="Wolatari Multipurpose Farms">
      <div className="m-hero-backdrop" aria-hidden="true">
        <span className="m-hero-watermark">Wolatari</span>
      </div>
      <div className="m-hero-content">
        <h1>Fresh from our farm in Yenagoa.</h1>
        <p>Poultry, fish and eggs from Elebele, Azikoro and Otueke.</p>
        <div className="m-hero-actions">
          <Link href="/shop" className="m-hero-cta">
            Browse products
          </Link>
        </div>
      </div>
    </section>
  )
}
