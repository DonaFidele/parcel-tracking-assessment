import { PackageSearch } from 'lucide-react'
import { Button } from '@/components/ui/button'

type EmptyStateProps = {
  onReset: () => void
}

export function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border bg-card px-6 py-10 text-center">
      <PackageSearch className="size-8 text-muted-foreground" aria-hidden="true" />
      <h2 className="text-lg font-semibold">No parcels found</h2>
      <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
        No parcel matches your search and status filter. Try another term or reset the filters.
      </p>
      <Button onClick={onReset} size="lg" className="mt-2">
        Reset filters
      </Button>
    </div>
  )
}
