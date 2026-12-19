import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { LanguageProvider } from '@/contexts/LanguageContext'

/** Instantly jump to the top of the page whenever the route changes. */
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

/**
 * Global shell: lightweight language provider + overlay Navbar + routed page + minimal footer.
 * No bottom navigation bar — top navbar only.
 */
export default function RootLayout() {
  return (
    <LanguageProvider>
      <ScrollToTop />
      <div className="flex min-h-[100dvh] flex-col bg-white text-slate-900">
        <Navbar />
        <main className="flex-1 bg-white">
          <Outlet />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}
