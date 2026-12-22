import { Search } from 'lucide-react'

type SearchBarProps = {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="w-full md:w-72">
      {/* Label and hint are hidden visually but still read by screen readers. */}
      <label htmlFor="parcel-search" className="sr-only">
        Search parcels
      </label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id="parcel-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Tracking no., recipient or city"
          aria-describedby="parcel-search-hint"
          className="h-10 w-full rounded-md border border-input bg-card pl-9 pr-3 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:text-sm"
        />
      </div>
      <p id="parcel-search-hint" className="sr-only">
        Not case-sensitive. Extra spaces are ignored.
      </p>
    </div>
  )
}
