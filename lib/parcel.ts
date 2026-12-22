export type ParcelStatus = 'pending' | 'in_transit' | 'delivered'

// "all" is only used by the filter, a parcel can never have this status.
export type StatusFilterValue = ParcelStatus | 'all'

export type Parcel = {
  trackingNumber: string
  recipientName: string // "SURNAME First name", as written in Benin
  destinationCity: string
  status: ParcelStatus
  lastUpdate: string // ISO date, e.g. "2026-12-18"
}

// The order a parcel goes through, used by the progress bar.
export const STATUS_ORDER: ParcelStatus[] = ['pending', 'in_transit', 'delivered']

export const STATUS_LABELS: Record<ParcelStatus, string> = {
  pending: 'Pending',
  in_transit: 'In transit',
  delivered: 'Delivered',
}
