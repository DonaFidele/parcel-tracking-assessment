import { StatusBadge } from '@/components/status-badge'
import { StatusProgress } from '@/components/status-progress'
import type { Parcel } from '@/lib/parcel'

type ParcelTableProps = {
  parcels: Parcel[]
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

// Less important columns are hidden on small screens (hidden sm:table-cell, etc.).
export function ParcelTable({ parcels }: ParcelTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Parcels matching your search and status filter</caption>
        <thead className="bg-muted text-xs text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">Tracking no.</th>
            <th scope="col" className="px-4 py-3 font-medium">Status</th>
            <th scope="col" className="hidden px-4 py-3 font-medium md:table-cell">Progress</th>
            <th scope="col" className="px-4 py-3 font-medium">Recipient</th>
            <th scope="col" className="hidden px-4 py-3 font-medium sm:table-cell">Destination</th>
            <th scope="col" className="hidden px-4 py-3 font-medium lg:table-cell">Last update</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border bg-card">
          {parcels.map((parcel, index) => (
            // Each row starts a little later than the previous one (stagger effect).
            <tr
              key={parcel.trackingNumber}
              className="animate-rise-in transition-colors hover:bg-muted/50"
              style={{ animationDelay: `${350 + index * 80}ms` }}
            >
              <th scope="row" className="whitespace-nowrap px-4 py-4 font-mono font-medium">
                {parcel.trackingNumber}
              </th>
              <td className="px-4 py-4">
                <StatusBadge status={parcel.status} />
              </td>
              <td className="hidden px-4 py-4 md:table-cell">
                <div className="w-32">
                  <StatusProgress status={parcel.status} />
                </div>
              </td>
              <td className="px-4 py-4">{parcel.recipientName}</td>
              <td className="hidden px-4 py-4 sm:table-cell">{parcel.destinationCity}</td>
              <td className="hidden whitespace-nowrap px-4 py-4 text-muted-foreground lg:table-cell">
                <time dateTime={parcel.lastUpdate}>{formatDate(parcel.lastUpdate)}</time>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
