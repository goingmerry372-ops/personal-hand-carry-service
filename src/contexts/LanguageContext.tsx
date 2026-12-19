import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import type { Language, LocalizedText } from '@/data/portfolioData'

const STORAGE_KEY = 'kobel-language'

interface LanguageContextValue {
  /** Active language: `en` (English) or `mm` (Myanmar Unicode). */
  lang: Language
  setLang: (lang: Language) => void
  toggleLang: () => void
  /** Pick the active string from a bilingual `{ en, mm }` pair. */
  t: (text: LocalizedText) => string
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en'

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'mm') return stored
  } catch {
    // Storage can be blocked inside restricted webviews — fall through to locale detection.
  }

  const browserLocale = window.navigator.language?.toLowerCase() ?? ''
  if (browserLocale.startsWith('my') || browserLocale.startsWith('mm')) return 'mm'

  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang === 'mm' ? 'my' : 'en'
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage failures (private mode / restricted webview).
    }
  }, [lang])

  const setLang = useCallback((next: Language) => setLangState(next), [])

  const toggleLang = useCallback(() => {
    setLangState((current) => (current === 'en' ? 'mm' : 'en'))
  }, [])

  const t = useCallback((text: LocalizedText) => text[lang], [lang])

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, toggleLang, t }),
    [lang, setLang, toggleLang, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a <LanguageProvider>')
  }
  return context
}
