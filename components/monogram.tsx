import { cn } from '@/lib/utils'

export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center rounded-full border border-current font-serif font-semibold leading-none',
        className,
      )}
    >
      <span className="absolute inset-[3px] rounded-full border border-current opacity-30" />
      <span className="relative -translate-y-[0.04em] tracking-[0.02em]">JR</span>
    </span>
  )
}
