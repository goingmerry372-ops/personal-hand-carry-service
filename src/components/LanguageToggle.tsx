import { useLanguage } from '@/contexts/LanguageContext'
import { portfolioData } from '@/data/portfolioData'
import { cn } from '@/lib/utils'

interface LanguageToggleProps {
  /** `solid` = dark-on-white pill for frosted navbar / drawer. Otherwise light-on-photo pill. */
  solid?: boolean
  className?: string
}

/**
 * Lightweight EN / MM toggle (no i18n library).
 * Shared by the top navbar and the mobile drawer.
 */
export function LanguageToggle({ solid = false, className }: LanguageToggleProps) {
  const { lang, setLang } = useLanguage()
  const { languageLabel, languageOptions } = portfolioData.UI

  return (
    <div
      role="group"
      aria-label={languageLabel[lang]}
      className={cn(
        'inline-flex h-9 shrink-0 items-center rounded-full p-0.5 text-[11px] font-semibold transition-colors duration-300 sm:text-xs',
        solid
          ? 'bg-slate-100 text-slate-500'
          : 'bg-white/15 text-white/80 ring-1 ring-white/25 backdrop-blur-sm',
        className,
      )}
    >
      {languageOptions.map((option) => {
        const isActive = lang === option.code
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLang(option.code)}
            aria-pressed={isActive}
            className={cn(
              'inline-flex h-8 min-w-9 cursor-pointer items-center justify-center rounded-full px-2.5 tracking-wide transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-1 sm:min-w-10',
              isActive
                ? 'bg-white text-slate-900 shadow-sm'
                : solid
                  ? 'text-slate-500 hover:text-slate-900'
                  : 'text-white/75 hover:text-white',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
