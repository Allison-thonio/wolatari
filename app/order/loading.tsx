import { OrderFormSkeleton } from '@/components/shared/order-form-skeleton'

export default function OrderLoading() {
  return (
    <main className="site-shell page-section order-page" aria-busy="true">
      <div className="page-intro compact-intro">
        <div className="skeleton-block skeleton-heading" />
        <div className="skeleton-block skeleton-line" />
      </div>
      <OrderFormSkeleton />
    </main>
  )
}
