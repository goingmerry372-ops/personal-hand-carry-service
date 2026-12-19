import { PhoneCall, Send } from 'lucide-react'

import type { ContactIconName } from '@/data/portfolioData'
import { cn } from '@/lib/utils'

interface SocialIconProps {
  name: ContactIconName
  className?: string
}

/**
 * Compact brand glyphs for social links.
 * lucide-react no longer ships brand marks, so Facebook uses a tiny inline glyph
 * while Telegram / Viber / phone reuse crisp stroke icons.
 */
export function SocialIcon({ name, className }: SocialIconProps) {
  if (name === 'facebook') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={cn('size-4', className)}
      >
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
      </svg>
    )
  }

  const Icon = name === 'telegram' ? Send : PhoneCall
  return <Icon aria-hidden="true" className={cn('size-4', className)} />
}
