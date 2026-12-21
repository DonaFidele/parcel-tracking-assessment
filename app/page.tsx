import { Package } from 'lucide-react'
import { ParcelTracker } from '@/components/parcel-tracker'
import { parcels } from '@/data/parcels'

export default function Page() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col gap-6 px-4 py-8 md:px-8 md:py-12">
      <header className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Package className="size-5" aria-hidden="true" />
        </span>
        <div className="flex flex-col">
          <h1 className="text-balance text-2xl font-semibold tracking-tight">Parcel tracking</h1>
          <p className="text-sm text-muted-foreground">Follow the parcels you have shipped.</p>
        </div>
      </header>

      <ParcelTracker parcels={parcels} />
    </main>
  )
}
