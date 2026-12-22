import type { Parcel, StatusFilterValue } from './parcel'

// Trims the text, collapses repeated spaces, lowercases it and removes accents,
// so "  porto   NOVO " matches "porto novo" and "precieux" matches "Précieux".
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()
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
      normalizeText(parcel.recipientName).includes(search) ||
      normalizeText(parcel.destinationCity).includes(search)

    return matchesStatus && matchesSearch
  })
}
