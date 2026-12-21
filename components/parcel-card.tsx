import { Clock, PackageCheck, Truck } from 'lucide-react'
import { STATUS_LABELS, type Parcel } from '@/lib/parcel'

type ParcelCardProps = {
  parcel: Parcel
}

// Each status has its own icon and text, so it is never shown by color alone.
const STATUS_ICONS = {
  pending: Clock,
  in_transit: Truck,
  delivered: PackageCheck,
}

const STATUS_STYLES = {
  pending: 'border-border bg-muted text-foreground',
  in_transit: 'border-primary/30 bg-primary/10 text-primary',
  delivered: 'border-success/30 bg-success/10 text-success',
}

function formatDate(isoDate: string): string {
  // timeZone UTC keeps the server and browser output identical.
  return new Date(isoDate).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function ParcelCard({ parcel }: ParcelCardProps) {
  const StatusIcon = STATUS_ICONS[parcel.status]

  return (
    <article className="flex h-full flex-col rounded-lg border border-border bg-card text-card-foreground">
      <div className="flex flex-wrap items-start justify-between gap-3 p-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Tracking no.
          </span>
          <h2 className="font-mono text-lg font-semibold">{parcel.trackingNumber}</h2>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium ${STATUS_STYLES[parcel.status]}`}
        >
          <StatusIcon className="size-4" aria-hidden="true" />
          {STATUS_LABELS[parcel.status]}
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-4 border-t border-dashed border-border p-4 text-sm">
        <div className="flex flex-col gap-1">
          <dt className="text-muted-foreground">Recipient</dt>
          <dd className="font-medium">{parcel.recipientFirstName}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-muted-foreground">Destination</dt>
          <dd className="font-medium">{parcel.destinationCity}</dd>
        </div>
        <div className="col-span-2 flex flex-col gap-1">
          <dt className="text-muted-foreground">Last update</dt>
          <dd className="font-medium">
            <time dateTime={parcel.lastUpdate}>{formatDate(parcel.lastUpdate)}</time>
          </dd>
        </div>
      </dl>
    </article>
  )
}
