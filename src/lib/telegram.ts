interface TelegramWebApp {
  ready: () => void
  expand: () => void
  setHeaderColor?: (color: string) => void
  setBackgroundColor?: (color: string) => void
}

interface TelegramWindow extends Window {
  Telegram?: { WebApp?: TelegramWebApp }
}

/**
 * Boots the Telegram Mini App shell when the site is opened inside Telegram.
 * Safely does nothing in a regular browser tab.
 */
export function initTelegramMiniApp() {
  const webApp = (window as TelegramWindow).Telegram?.WebApp
  if (!webApp) return

  try {
    webApp.ready()
    webApp.expand()
    webApp.setHeaderColor?.('#ffffff')
    webApp.setBackgroundColor?.('#ffffff')
  } catch {
    // Telegram SDK is optional — never block app start because of it.
  }
}
