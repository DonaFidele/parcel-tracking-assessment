import { CircleCheck, Clock, Truck } from 'lucide-react'
import { STATUS_LABELS, type ParcelStatus } from '@/lib/parcel'

type StatusBadgeProps = {
  status: ParcelStatus
}

// Each status has its own icon and text, so it is never shown by color alone.
const STATUS_ICONS = {
  pending: Clock,
  in_transit: Truck,
  delivered: CircleCheck,
}

// Traffic-light colors: red = pending, amber = in transit, green = delivered.
const BADGE_STYLES = {
  pending: 'border-status-pending/40 bg-status-pending/15 text-status-pending',
  in_transit: 'border-status-transit/40 bg-status-transit/15 text-status-transit',
  delivered: 'border-status-delivered/40 bg-status-delivered/15 text-status-delivered',
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const StatusIcon = STATUS_ICONS[status]

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-semibold ${BADGE_STYLES[status]}`}
    >
      <StatusIcon
        className={`size-3.5 ${status === 'in_transit' ? 'animate-drive' : ''}`}
        aria-hidden="true"
      />
      {STATUS_LABELS[status]}
    </span>
  )
}
