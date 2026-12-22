import { AppSidebar } from '@/components/app-sidebar'
import { LogoTile } from '@/components/logo-tile'
import { ParcelTracker } from '@/components/parcel-tracker'
import { parcels } from '@/data/parcels'

export default function Page() {
  return (
    <div className="flex min-h-dvh bg-shell">
      <AppSidebar parcelCount={parcels.length} />

      {/* On larger screens the content sits in an inset panel next to the sidebar. */}
      <div className="flex min-w-0 flex-1 flex-col md:py-2 md:pr-2">
        <div className="flex flex-1 flex-col bg-background md:rounded-xl md:border md:border-border">
          <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 md:px-6">
            <div className="flex items-center gap-3">
              <LogoTile className="md:hidden" />
              <h1 className="text-base font-semibold">Parcel tracking</h1>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal">YES! / Yobante Express</p>
          </header>

          <main className="flex flex-1 flex-col p-4 md:p-6">
            <ParcelTracker parcels={parcels} />
          </main>
        </div>
      </div>
    </div>
  )
}
