import { describe, expect, it } from 'vitest'
import { parcels } from '../data/parcels'
import { filterParcels } from './filter-parcels'

describe('filterParcels', () => {
  it('returns every parcel when search is empty and status is "all"', () => {
    expect(filterParcels(parcels, '', 'all')).toHaveLength(3)
  })

  it('finds a parcel by tracking number', () => {
    const result = filterParcels(parcels, 'PK-2026-0387', 'all')
    expect(result.map((parcel) => parcel.recipientName)).toEqual(['GNANCADJA Précieux'])
  })

  it('ignores letter case and extra spaces', () => {
    const result = filterParcels(parcels, '   kLeKlE    dOnA  ', 'all')
    expect(result.map((parcel) => parcel.trackingNumber)).toEqual(['PK-2026-0412'])
  })

  it('ignores accents', () => {
    const result = filterParcels(parcels, 'precieux', 'all')
    expect(result.map((parcel) => parcel.trackingNumber)).toEqual(['PK-2026-0387'])
  })

  it('finds a parcel by destination city', () => {
    const result = filterParcels(parcels, 'parakou', 'all')
    expect(result.map((parcel) => parcel.status)).toEqual(['delivered'])
  })

  it('filters by status only', () => {
    const result = filterParcels(parcels, '', 'in_transit')
    expect(result.map((parcel) => parcel.trackingNumber)).toEqual(['PK-2026-0387'])
  })

  it('combines search and status filter', () => {
    // "Romaric" exists, but his parcel is delivered, not pending.
    expect(filterParcels(parcels, 'romaric', 'pending')).toEqual([])
    expect(filterParcels(parcels, 'romaric', 'delivered')).toHaveLength(1)
  })

  it('returns an empty list when nothing matches', () => {
    expect(filterParcels(parcels, 'Lagos', 'all')).toEqual([])
  })

  it('does not modify the original list', () => {
    const copy = [...parcels]
    filterParcels(parcels, 'gnancadja', 'in_transit')
    expect(parcels).toEqual(copy)
  })
})
