import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronRight, Menu, Plane, Send } from 'lucide-react'

import { LanguageToggle } from '@/components/LanguageToggle'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { useLanguage } from '@/contexts/LanguageContext'
import { portfolioData } from '@/data/portfolioData'
import { cn } from '@/lib/utils'

/** Scroll distance (px) after which the transparent Home navbar turns frosted white. */
const SCROLL_THRESHOLD = 16

export function Navbar() {
  const { pathname } = useLocation()
  const { lang, t } = useLanguage()
  const { brand, nav, cta, UI } = portfolioData

  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Track page scroll (passive listener for smooth mobile / Mini App scrolling).
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Home at the top = transparent overlay; inner pages or scrolled Home = frosted white.
  const solid = !isHome || scrolled
  const isMyanmar = lang === 'mm'
  const mmText = isMyanmar ? 'font-mm leading-relaxed' : undefined

  return (
    <header
      className={cn(
        'inset-x-0 top-0 z-50 pt-safe transition-[background-color,box-shadow,border-color,color] duration-300',
        solid
          ? 'fixed border-b border-slate-200/60 bg-white/95 text-slate-900 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.35)] backdrop-blur-md'
          : 'absolute border-b border-transparent bg-transparent text-white',
      )}
    >
      <div className="safe-x mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 md:grid md:h-18 md:grid-cols-[1fr_auto_1fr] lg:h-20">
        {/* Left: Logo / Brand */}
        <div className="flex min-w-0 items-center justify-start">
          <Link
            to="/"
            aria-label={brand.name}
            className="group inline-flex items-center gap-2.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            <span
              className={cn(
                'flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
                solid
                  ? 'bg-slate-900 text-white'
                  : 'bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm',
              )}
            >
              <Plane className="size-4" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-col justify-center">
              <span className="text-[17px] leading-none font-bold tracking-tight">
                {brand.name}
              </span>
              <span
                className={cn(
                  'mt-1 truncate text-[10px] font-semibold',
                  isMyanmar
                    ? 'hidden font-mm leading-relaxed tracking-normal lg:block'
                    : 'hidden leading-none uppercase tracking-[0.16em] sm:block',
                  solid ? 'text-slate-500' : 'text-white/75',
                )}
              >
                {t(brand.tagline)}
              </span>
            </span>
          </Link>
        </div>

        {/* Center: Desktop navigation */}
        <nav aria-label={t(UI.primaryNavLabel)} className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <NavLink
              key={item.id}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-orange-500 lg:px-4',
                  solid
                    ? isActive
                      ? 'text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                    : isActive
                      ? 'text-white'
                      : 'text-white/80 hover:text-white',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span className={cn(isMyanmar && 'font-mm leading-relaxed')}>
                    {t(item.label)}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute bottom-0.5 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-orange-500 transition-all duration-300',
                      isActive ? 'w-4 opacity-100' : 'w-0 opacity-0',
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: EN/MM toggle + compact CTA + mobile menu trigger */}
        <div className="flex items-center justify-end gap-2 sm:gap-2.5">
          <LanguageToggle solid={solid} />

          <Button
            asChild
            size="sm"
            className="hidden h-9 px-4 shadow-sm sm:inline-flex"
          >
            <a href={cta.href} target="_blank" rel="noopener noreferrer">
              <Send className="size-3.5" aria-hidden="true" />
              <span className={cn(isMyanmar && 'font-mm leading-relaxed')}>{t(cta.label)}</span>
            </a>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={t(UI.openMenu)}
                className={cn(
                  'inline-flex size-10 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent md:hidden',
                  solid
                    ? 'border border-slate-200 bg-white text-slate-900 hover:bg-slate-100'
                    : 'bg-white/10 text-white ring-1 ring-white/25 backdrop-blur-sm hover:bg-white/20',
                )}
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              closeLabel={t(UI.closeMenu)}
              className="w-[88%] max-w-sm gap-0 border-slate-100 bg-white p-0 text-slate-900"
            >
              <SheetHeader className="border-b border-slate-100 px-6 pt-[max(1.5rem,env(safe-area-inset-top))] pb-5 text-left">
                <SheetTitle className="text-base font-bold tracking-tight">
                  <Link
                    to="/"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                      <Plane className="size-4" aria-hidden="true" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-[17px] leading-none font-bold tracking-tight text-slate-900">
                        {brand.name}
                      </span>
                      <span
                        className={cn(
                          'mt-1 text-[10px] font-semibold text-slate-500',
                          isMyanmar
                            ? 'font-mm leading-relaxed tracking-normal'
                            : 'leading-none uppercase tracking-[0.16em]',
                        )}
                      >
                        {t(brand.tagline)}
                      </span>
                    </span>
                  </Link>
                </SheetTitle>
                <SheetDescription
                  className={cn('pt-1 text-xs text-slate-500', mmText)}
                >
                  {brand.routeLine}
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label={t(UI.mobileNavLabel)}
                className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-5"
              >
                {nav.map((item) => (
                  <NavLink
                    key={item.id}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-orange-500',
                        isActive
                          ? 'bg-orange-50 text-orange-700'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900',
                        mmText,
                      )
                    }
                  >
                    {t(item.label)}
                    <ChevronRight className="size-4 opacity-50" aria-hidden="true" />
                  </NavLink>
                ))}
              </nav>

              <div className="space-y-3 border-t border-slate-100 px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                <div className="flex items-center justify-between gap-4">
                  <span className={cn('text-xs font-medium text-slate-500', mmText)}>
                    {t(UI.languageLabel)}
                  </span>
                  <LanguageToggle solid />
                </div>
                <Button asChild size="lg" className="w-full">
                  <a
                    href={cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                  >
                    <Send aria-hidden="true" />
                    <span className={cn(isMyanmar && 'font-mm leading-relaxed')}>
                      {t(cta.labelLong)}
                    </span>
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
