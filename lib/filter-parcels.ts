import type { Parcel, StatusFilterValue } from './parcel'

// Trims the text, collapses repeated spaces and lowercases it,
// so "  porto   NOVO " and "porto novo" are compared the same way.
export function normalizeText(text: string): string {
  return text.trim().replace(/\s+/g, ' ').toLowerCase()
}

// Pure function: same inputs always give the same output, nothing is modified.
export function filterParcels(
  parcels: Parcel[],
  searchText: string,
  status: StatusFilterValue,
): Parcel[] {
  const search = normalizeText(searchText)

  return parcels.filter((parcel) => {
    const matchesStatus = status === 'all' || parcel.status === status

    const matchesSearch =
      search === '' ||
      normalizeText(parcel.trackingNumber).includes(search) ||
      normalizeText(parcel.recipientFirstName).includes(search) ||
      normalizeText(parcel.destinationCity).includes(search)

    return matchesStatus && matchesSearch
  })
}
