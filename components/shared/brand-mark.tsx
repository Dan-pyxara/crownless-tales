import { cn } from '@/lib/utils'
import { Crown } from 'lucide-react'

interface BrandMarkProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  withWordmark?: boolean
  subtitle?: string
}

const sizes = {
  sm: { box: 'size-8', icon: 'size-4', title: 'text-sm' },
  md: { box: 'size-10', icon: 'size-5', title: 'text-lg' },
  lg: { box: 'size-14', icon: 'size-7', title: 'text-2xl' },
}

export function BrandMark({
  className,
  size = 'md',
  withWordmark = true,
  subtitle,
}: BrandMarkProps) {
  const s = sizes[size]
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div
        className={cn(
          'relative grid place-items-center rounded-md border border-primary/40 bg-gradient-to-b from-primary/15 to-transparent',
          s.box,
        )}
      >
        <Crown className={cn('text-primary', s.icon)} strokeWidth={1.5} />
        <span className="absolute inset-x-2 -bottom-px h-px bg-primary/50" />
      </div>
      {withWordmark ? (
        <div className="leading-none">
          <p className={cn('font-serif font-semibold tracking-wide text-foreground', s.title)}>
            Crownless Tales
          </p>
          {subtitle ? (
            <p className="mt-1 text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
              {subtitle}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
