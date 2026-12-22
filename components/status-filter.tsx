import type { StatusFilterValue } from '@/lib/parcel'

type StatusFilterProps = {
  value: StatusFilterValue
  onChange: (value: StatusFilterValue) => void
  // How many parcels have each status, shown next to each option.
  counts: Record<StatusFilterValue, number>
}

const OPTIONS: { value: StatusFilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'in_transit', label: 'In transit' },
  { value: 'delivered', label: 'Delivered' },
]

// Looks like tabs, but uses native radio buttons: Tab moves into the group,
// arrow keys move between options, and screen readers announce "radio, 1 of 4".
export function StatusFilter({ value, onChange, counts }: StatusFilterProps) {
  return (
    <fieldset>
      <legend className="sr-only">Filter by status</legend>
      <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1">
        {OPTIONS.map((option) => (
          <label
            key={option.value}
            className="group flex cursor-pointer items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground has-[:checked]:bg-background has-[:checked]:text-foreground has-[:checked]:shadow-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
          >
            <input
              type="radio"
              name="status-filter"
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
            <span className="rounded-full bg-border px-1.5 text-xs font-semibold tabular-nums text-foreground group-has-[:checked]:bg-foreground group-has-[:checked]:text-background">
              {counts[option.value]}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
