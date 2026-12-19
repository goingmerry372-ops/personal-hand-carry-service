import { cn } from '@/lib/utils'

interface PageHeaderProps {
  eyebrow: string
  title: string
  note: string
  isMyanmar: boolean
  className?: string
}

/**
 * Shared inner-page header: small orange eyebrow pill, strong title and a short note.
 * Left-aligned by default and constrained to a readable measure on tablet / desktop.
 */
export function PageHeader({
  eyebrow,
  title,
  note,
  isMyanmar,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn('max-w-3xl', className)}>
      <span className="inline-flex w-fit items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-[11px] font-semibold text-orange-700 ring-1 ring-orange-100 sm:text-xs">
        <span className="size-1.5 rounded-full bg-orange-500" aria-hidden="true" />
        <span
          className={cn(
            isMyanmar
              ? 'font-mm leading-relaxed tracking-normal normal-case'
              : 'uppercase tracking-[0.16em]',
          )}
        >
          {eyebrow}
        </span>
      </span>

      <h1
        className={cn(
          'mt-5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl md:text-5xl',
          isMyanmar ? 'font-mm leading-[1.55]' : 'leading-tight',
        )}
      >
        {title}
      </h1>

      <p
        className={cn(
          'mt-4 max-w-xl text-base text-slate-500 md:text-lg',
          isMyanmar ? 'font-mm leading-relaxed' : 'leading-relaxed',
        )}
      >
        {note}
      </p>
    </header>
  )
}
