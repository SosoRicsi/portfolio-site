import { cn } from '@/lib/utils'

export function SectionLabel({
  children,
  tone = 'light',
  className,
}: {
  children: React.ReactNode
  tone?: 'light' | 'dark'
  className?: string
}) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.26em]',
        tone === 'dark' ? 'text-accent-soft' : 'text-accent',
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  )
}
