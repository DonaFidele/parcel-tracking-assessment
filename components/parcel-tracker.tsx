'use client'

import { useState } from 'react'
import { EmptyState } from '@/components/empty-state'
import { ParcelTable } from '@/components/parcel-table'
import { SearchBar } from '@/components/search-bar'
import { StatCards } from '@/components/stat-cards'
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

  // Counted on the full list, so the numbers do not change while typing.
  const counts = {
    all: parcels.length,
    pending: parcels.filter((parcel) => parcel.status === 'pending').length,
    in_transit: parcels.filter((parcel) => parcel.status === 'in_transit').length,
    delivered: parcels.filter((parcel) => parcel.status === 'delivered').length,
  }

  function resetFilters() {
    setSearchText('')
    setStatus('all')
  }

  const countLabel =
    visibleParcels.length === 1 ? '1 parcel found' : `${visibleParcels.length} parcels found`

  return (
    <div className="flex flex-col gap-6">
      <StatCards counts={counts} />

      <section aria-labelledby="parcels-heading" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 id="parcels-heading" className="text-lg font-semibold">
            Your parcels
          </h2>
          {/* role="status" makes screen readers announce the new count after each change. */}
          <p role="status" className="text-sm text-muted-foreground">
            {countLabel}
          </p>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <StatusFilter value={status} onChange={setStatus} counts={counts} />
          <SearchBar value={searchText} onChange={setSearchText} />
        </div>

        {visibleParcels.length === 0 ? (
          <EmptyState onReset={resetFilters} />
        ) : (
          <ParcelTable parcels={visibleParcels} />
        )}
      </section>
    </div>
  )
}
