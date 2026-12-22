import { YesLogo } from '@/components/yes-logo'

type LogoTileProps = {
  className?: string
}

// The logo has a dark navy quarter, so it sits on a light tile to stay visible on the dark theme.
export function LogoTile({ className = '' }: LogoTileProps) {
  return (
    <span className={`flex size-9 shrink-0 items-center justify-center rounded-md bg-foreground ${className}`}>
      <YesLogo className="h-5 w-6" />
    </span>
  )
}
