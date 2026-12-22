type YesLogoProps = {
  className?: string
}

// Recreation of the YES! / Yobante Express mark: four quarters,
// flat on top and rounded at the bottom, one brand color each.
// On load, the quarters pop in one after another to "assemble" the logo.
export function YesLogo({ className }: YesLogoProps) {
  return (
    <svg viewBox="0 0 48 40" className={className} role="img" aria-label="YES! Yobante Express">
      <path d="M0 0H23V16H0Z" className="animate-logo-piece fill-teal" style={{ animationDelay: '0ms' }} />
      <path d="M25 0H48V16H25Z" className="animate-logo-piece fill-navy" style={{ animationDelay: '100ms' }} />
      <path
        d="M0 18H23V40A23 22 0 0 1 0 18Z"
        className="animate-logo-piece fill-mustard"
        style={{ animationDelay: '200ms' }}
      />
      <path
        d="M25 18H48A23 22 0 0 1 25 40Z"
        className="animate-logo-piece fill-burgundy"
        style={{ animationDelay: '300ms' }}
      />
    </svg>
  )
}
