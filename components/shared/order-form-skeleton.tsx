export function OrderFormSkeleton() {
  return (
    <div className="order-layout" aria-hidden="true">
      <div className="order-aside skeleton-block skeleton-aside" />
      <div className="inquiry-form">
        <div className="form-field">
          <div className="skeleton-block skeleton-label" />
          <div className="skeleton-block skeleton-input" />
        </div>
        <div className="form-field">
          <div className="skeleton-block skeleton-label" />
          <div className="skeleton-block skeleton-input" />
        </div>
        <div className="form-field">
          <div className="skeleton-block skeleton-label" />
          <div className="skeleton-block skeleton-input" />
        </div>
        <div className="form-field">
          <div className="skeleton-block skeleton-label" />
          <div className="skeleton-block skeleton-input" />
        </div>
        <div className="form-field">
          <div className="skeleton-block skeleton-label" />
          <div className="skeleton-block skeleton-textarea" />
        </div>
        <div className="skeleton-block skeleton-button" />
      </div>
    </div>
  )
}
