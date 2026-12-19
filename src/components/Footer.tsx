import { Link, NavLink } from 'react-router-dom'
import { Plane } from 'lucide-react'

import { SocialIcon } from '@/components/SocialIcon'
import { useLanguage } from '@/contexts/LanguageContext'
import { portfolioData } from '@/data/portfolioData'
import { cn } from '@/lib/utils'

export function Footer() {
  const { lang, t } = useLanguage()
  const { brand, nav, socials, footer, UI } = portfolioData
  const isMyanmar = lang === 'mm'
  const mmText = isMyanmar ? 'font-mm leading-relaxed' : undefined

  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="safe-x mx-auto flex w-full max-w-6xl flex-col items-center gap-5 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-center md:flex-row md:items-center md:justify-between md:gap-6 md:pt-6 md:pb-[max(1.5rem,env(safe-area-inset-bottom))] md:text-left">
        {/* Left: brand + route line + copyright */}
        <div className="flex flex-col items-center gap-1 md:items-start">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
          >
            <span className="flex size-6 items-center justify-center rounded-lg bg-slate-900 text-white">
              <Plane className="size-3.5" aria-hidden="true" />
            </span>
            <span className="text-sm font-bold tracking-tight text-slate-900">
              {brand.name}
            </span>
          </Link>
          <p className={cn('text-xs font-medium text-slate-500', mmText)}>{brand.routeLine}</p>
          <p className="text-xs text-slate-400">{footer.copyright}</p>
        </div>

        {/* Center: simple nav links */}
        <nav
          aria-label={t(UI.footerNavLabel)}
          className="flex items-center gap-5 text-sm sm:gap-6"
        >
          {nav.map((item) => (
            <NavLink
              key={item.id}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-md transition-colors outline-none focus-visible:ring-2 focus-visible:ring-orange-500',
                  isActive
                    ? 'font-medium text-slate-900'
                    : 'text-slate-500 hover:text-slate-900',
                  mmText,
                )
              }
            >
              {t(item.label)}
            </NavLink>
          ))}
        </nav>

        {/* Right: compact social icons */}
        <ul className="flex items-center gap-2">
          {socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex size-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors outline-none hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              >
                <SocialIcon name={social.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
