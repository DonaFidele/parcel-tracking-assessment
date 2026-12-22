import { BarChart3, Package, Settings, Truck, Users } from 'lucide-react'
import { LogoTile } from '@/components/logo-tile'

type AppSidebarProps = {
  parcelCount: number
}

// Pages that do not exist yet. They are plain text, not links, so nothing pretends to work.
const UPCOMING_PAGES = [
  { label: 'Shipments', icon: Truck },
  { label: 'Recipients', icon: Users },
  { label: 'Reports', icon: BarChart3 },
  { label: 'Settings', icon: Settings },
]

const MERCHANT = {
  storeName: 'Boutique Cotonou',
  email: 'contact@boutique-cotonou.bj',
  initials: 'BC',
}

// Visible from tablet width (md) upward. On phones the header shows the logo instead.
export function AppSidebar({ parcelCount }: AppSidebarProps) {
  return (
    <aside className="hidden w-60 shrink-0 flex-col gap-8 p-4 md:flex">
      <div className="flex items-center gap-3 px-1">
        <LogoTile />
        <div className="flex flex-col">
          <span className="text-sm font-semibold">YES! Yobante Express</span>
          <span className="text-xs text-muted-foreground">Merchant portal</span>
        </div>
      </div>

      <nav aria-label="Main" className="flex flex-col gap-6">
        <a
          href="/"
          aria-current="page"
          className="flex items-center gap-3 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
        >
          <Package className="size-4" aria-hidden="true" />
          Parcels
          <span className="ml-auto rounded-full bg-teal text-primary-foreground px-2 text-xs font-semibold">{parcelCount}</span>
        </a>

        <div className="flex flex-col gap-1">
          <p className="px-3 pb-1 text-xs font-medium text-muted-foreground">Coming soon</p>
          <ul className="flex flex-col gap-1">
            {UPCOMING_PAGES.map((page) => (
              <li key={page.label} className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground">
                <page.icon className="size-4" aria-hidden="true" />
                {page.label}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section
        aria-label="Merchant profile"
        className="mt-auto flex flex-col gap-3 rounded-lg border border-border bg-background p-3"
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-teal text-sm font-semibold text-primary-foreground"
          >
            {MERCHANT.initials}
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-medium">{MERCHANT.storeName}</span>
            <span className="truncate text-xs text-muted-foreground" title={MERCHANT.email}>
              {MERCHANT.email}
            </span>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">Demo account. Fictitious data, no backend.</p>
      </section>
    </aside>
  )
}
