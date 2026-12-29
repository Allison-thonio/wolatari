// CONFIRM WITH OWNERS: Replace null entries below with real farm product descriptions.
// Leave empty/null to hide descriptions instead of rendering filler copy.
export const PRODUCT_DESCRIPTIONS: Record<string, string | null> = {
  'broiler-chicken': null, // CONFIRM WITH OWNERS
  catfish: null, // CONFIRM WITH OWNERS
  gizzard: null, // CONFIRM WITH OWNERS
  'farm-eggs': null, // CONFIRM WITH OWNERS
  'old-layers': null, // CONFIRM WITH OWNERS
  fingerlings: null, // CONFIRM WITH OWNERS
  turkey: null, // CONFIRM WITH OWNERS
}

export function getProductDescription(slug: string, cmsDescription?: string): string | null {
  const fromContent = PRODUCT_DESCRIPTIONS[slug]
  if (fromContent && fromContent.trim().length > 0) return fromContent.trim()
  if (cmsDescription && cmsDescription.trim().length > 0) return cmsDescription.trim()
  return null
}
