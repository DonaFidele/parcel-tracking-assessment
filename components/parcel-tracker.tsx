'use client'

import { useState } from 'react'
import { EmptyState } from '@/components/empty-state'
import { ParcelCard } from '@/components/parcel-card'
import { SearchBar } from '@/components/search-bar'
import { StatusFilter } from '@/components/status-filter'
import { filterParcels } from '@/lib/filter-parcels'
import type { Parcel, StatusFilterValue } from '@/lib/parcel'

type ParcelTrackerProps = {
  parcels: Parcel[]
}

export function ParcelTracker({ parcels }: ParcelTrackerProps) {
  const [searchText, setSearchText] = useState('')
  const [status, setStatus] = useState<StatusFilterValue>('all')

  // Derived from state on every render, so it never needs its own state.
  const visibleParcels = filterParcels(parcels, searchText, status)

  function resetFilters() {
    setSearchText('')
    setStatus('all')
  }

  const countLabel =
    visibleParcels.length === 1 ? '1 parcel found' : `${visibleParcels.length} parcels found`

  return (
    <div className="flex flex-col gap-6">
      <section aria-label="Filters" className="flex flex-col gap-5 rounded-lg border border-border bg-card p-4 md:p-5">
        <SearchBar value={searchText} onChange={setSearchText} />
        <StatusFilter value={status} onChange={setStatus} />
      </section>

      {/* role="status" makes screen readers announce the new count after each change. */}
      <p role="status" className="text-sm font-medium text-muted-foreground">
        {countLabel}
      </p>

      {visibleParcels.length === 0 ? (
        <EmptyState onReset={resetFilters} />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleParcels.map((parcel) => (
            <li key={parcel.trackingNumber}>
              <ParcelCard parcel={parcel} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
