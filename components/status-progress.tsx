import { STATUS_LABELS, STATUS_ORDER, type ParcelStatus } from '@/lib/parcel'

type StatusProgressProps = {
  status: ParcelStatus
}

// Same traffic-light colors as the status badge.
const FILL_COLORS = {
  pending: 'bg-status-pending',
  in_transit: 'bg-status-transit',
  delivered: 'bg-status-delivered',
}

export function StatusProgress({ status }: StatusProgressProps) {
  const currentStep = STATUS_ORDER.indexOf(status) + 1

  return (
    <div>
      {/* The bar is visual only; this sentence gives the same information to screen readers. */}
      <p className="sr-only">
        Step {currentStep} of {STATUS_ORDER.length}: {STATUS_LABELS[status]}
      </p>
      <div className="flex gap-1" aria-hidden="true">
        {STATUS_ORDER.map((step, index) => (
          // Grey track; the colored part inside grows from left to right, one step after another.
          <span key={step} className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
            {index < currentStep && (
              <span
                className={`animate-fill-bar block h-full rounded-full ${FILL_COLORS[status]}`}
                style={{ animationDelay: `${600 + index * 200}ms` }}
              />
            )}
          </span>
        ))}
      </div>
    </div>
  )
}
