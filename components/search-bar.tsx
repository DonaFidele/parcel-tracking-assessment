import { Search } from 'lucide-react'

type SearchBarProps = {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="parcel-search" className="text-sm font-medium">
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
          placeholder="Tracking number, recipient or city"
          aria-describedby="parcel-search-hint"
          className="h-11 w-full rounded-md border border-input bg-card pl-9 pr-3 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        />
      </div>
      <p id="parcel-search-hint" className="text-sm text-muted-foreground">
        Not case-sensitive. Extra spaces are ignored.
      </p>
    </div>
  )
}
