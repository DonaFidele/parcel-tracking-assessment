import type { StatusFilterValue } from '@/lib/parcel'

type StatCardsProps = {
  counts: Record<StatusFilterValue, number>
}

const CARDS: { key: StatusFilterValue; title: string; note: string; dotColor: string }[] = [
  { key: 'all', title: 'Total parcels', note: 'Shipped from your store', dotColor: 'bg-foreground' },
  { key: 'pending', title: 'Pending', note: 'Waiting for pickup', dotColor: 'bg-status-pending' },
  { key: 'in_transit', title: 'In transit', note: 'On the road to the recipient', dotColor: 'bg-status-transit' },
  { key: 'delivered', title: 'Delivered', note: 'Handed to the recipient', dotColor: 'bg-status-delivered' },
]

export function StatCards({ counts }: StatCardsProps) {
  const total = counts.all

  return (
    <section aria-label="Summary">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {CARDS.map((card, index) => {
          // Share of all parcels; guarded so an empty list never divides by zero.
          const percent = total > 0 ? Math.round((counts[card.key] / total) * 100) : 0

          return (
            <li
              key={card.key}
              className="animate-rise-in flex flex-col gap-3 rounded-xl border border-border bg-card p-4 md:p-5"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className={`size-2 rounded-full ${card.dotColor}`} aria-hidden="true" />
                  {card.title}
                </span>
                {card.key !== 'all' && (
                  <span className="rounded-md border border-border px-1.5 text-xs tabular-nums text-muted-foreground">
                    {percent}%
                  </span>
                )}
              </div>
              <span className="text-3xl font-semibold tabular-nums">{counts[card.key]}</span>
              <span className="text-pretty text-xs leading-relaxed text-muted-foreground">{card.note}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
