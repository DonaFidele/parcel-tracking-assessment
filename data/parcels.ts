import type { Parcel } from '@/lib/parcel'

// Fictitious data, used only for this exercise.
export const parcels: Parcel[] = [
  {
    trackingNumber: 'PK-2026-0412',
    recipientName: 'KLEKLE Dona',
    destinationCity: 'Cotonou',
    status: 'pending',
    lastUpdate: '2026-12-19',
  },
  {
    trackingNumber: 'PK-2026-0387',
    recipientName: 'GNANCADJA Précieux',
    destinationCity: 'Porto-Novo',
    status: 'in_transit',
    lastUpdate: '2026-12-18',
  },
  {
    trackingNumber: 'PK-2026-0351',
    recipientName: 'HOUENOU Romaric',
    destinationCity: 'Parakou',
    status: 'delivered',
    lastUpdate: '2026-12-15',
  },
]
