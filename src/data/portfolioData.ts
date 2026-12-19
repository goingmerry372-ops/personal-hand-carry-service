/**
 * Centralized portfolio content.
 * Every editable piece of business text, photo, route stat, contact link and social link lives here.
 * Replace placeholder copy, photos and links in this single file when real data is ready.
 */

export type Language = 'en' | 'mm'

/** Bilingual string pair rendered by `useLanguage().t(...)`. */
export interface LocalizedText {
  en: string
  mm: string
}

export type SocialIconName = 'telegram' | 'viber' | 'facebook'
export type ContactIconName = SocialIconName | 'phone'

export interface NavLink {
  id: 'home' | 'services' | 'contact'
  to: string
  label: LocalizedText
}

export interface SocialLink {
  id: string
  label: string
  href: string
  icon: SocialIconName
}

export interface TrustStat {
  id: string
  location: LocalizedText
  value: LocalizedText
  detail: LocalizedText
}

export interface ServiceStory {
  id: string
  title: LocalizedText
  speech: LocalizedText
  image: string
  imageAlt: LocalizedText
}

export interface ContactChannel {
  id: string
  label: LocalizedText
  value: string
  href: string
  icon: ContactIconName
  primary?: boolean
  external?: boolean
}

export interface PagePlaceholder {
  title: LocalizedText
  note: LocalizedText
}

export interface PortfolioData {
  brand: {
    /** Placeholder brand name — swap with the real name in Phase 3. */
    name: string
    tagline: LocalizedText
    /** Short route line used in the footer. */
    routeLine: string
  }
  nav: NavLink[]
  cta: {
    label: LocalizedText
    labelLong: LocalizedText
    href: string
  }
  UI: {
    languageLabel: LocalizedText
    languageOptions: { code: Language; label: string }[]
    openMenu: LocalizedText
    closeMenu: LocalizedText
    primaryNavLabel: LocalizedText
    mobileNavLabel: LocalizedText
    footerNavLabel: LocalizedText
  }
  footer: {
    copyright: string
  }
  hero: {
    image: string
    imageAlt: LocalizedText
    eyebrow: LocalizedText
    title: LocalizedText
    intro: LocalizedText
  }
  trustStats: TrustStat[]
  stories: ServiceStory[]
  contact: {
    portrait: string
    portraitAlt: LocalizedText
    heading: LocalizedText
    note: LocalizedText
    locationNote: LocalizedText
    channels: ContactChannel[]
  }
  socials: SocialLink[]
  pages: {
    home: PagePlaceholder
    services: PagePlaceholder
    contact: PagePlaceholder
  }
}

/* -------------------------------------------------------------------------- */
/*  Placeholder photo URLs (stock travel & logistics — replace in Phase 3)    */
/* -------------------------------------------------------------------------- */

const PHOTOS = {
  hero: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=80',
  dubai:
    'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80',
  thailandTemple:
    'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1600&q=80',
  thailandBoats:
    'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1600&q=80',
  packing:
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1600&q=80',
  logistics:
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80',
  airport:
    'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=1600&q=80',
  portrait:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&crop=faces&w=900&h=1100&q=80',
} as const

/** Placeholder contact handles — replace with real links in Phase 3. */
const PLACEHOLDER_LINKS = {
  telegram: 'https://t.me/your_telegram',
  viber: 'viber://chat?number=%2B66000000000',
  phone: 'tel:+66000000000',
  facebook: 'https://facebook.com/yourpage',
} as const

/* -------------------------------------------------------------------------- */
/*  Portfolio data                                                            */
/* -------------------------------------------------------------------------- */

export const portfolioData: PortfolioData = {
  brand: {
    name: 'Kobel',
    tagline: {
      en: 'Hand-Carry Courier',
      mm: 'ကိုယ်တိုင်သယ်ဆောင်ပို့ဆောင်သူ',
    },
    routeLine: 'Thailand • Dubai ⇄ Myanmar',
  },

  nav: [
    { id: 'home', to: '/', label: { en: 'Home', mm: 'ပင်မစာမျက်နှာ' } },
    { id: 'services', to: '/services', label: { en: 'Services', mm: 'ဝန်ဆောင်မှုများ' } },
    { id: 'contact', to: '/contact', label: { en: 'Contact', mm: 'ဆက်သွယ်ရန်' } },
  ],

  cta: {
    label: { en: 'Telegram', mm: 'Telegram' },
    labelLong: { en: 'Message on Telegram', mm: 'Telegram မှ ဆက်သွယ်ရန်' },
    href: PLACEHOLDER_LINKS.telegram,
  },

  UI: {
    languageLabel: { en: 'Language', mm: 'ဘာသာစကား' },
    languageOptions: [
      { code: 'en', label: 'EN' },
      { code: 'mm', label: 'MM' },
    ],
    openMenu: { en: 'Open menu', mm: 'မီနူး ဖွင့်ရန်' },
    closeMenu: { en: 'Close menu', mm: 'မီနူး ပိတ်ရန်' },
    primaryNavLabel: { en: 'Primary navigation', mm: 'အဓိက လမ်းညွှန်မီနူး' },
    mobileNavLabel: { en: 'Mobile navigation', mm: 'မိုဘိုင်း လမ်းညွှန်မီနူး' },
    footerNavLabel: { en: 'Footer navigation', mm: 'အောက်ခြေလမ်းညွှန်မီနူး' },
  },

  footer: {
    copyright: '© 2026 Kobel',
  },

  hero: {
    image: PHOTOS.hero,
    imageAlt: {
      en: 'Airplane wing above sunlit clouds',
      mm: 'နေရောင်ခြည်နှင့် တိမ်တိုက်များပေါ်မှ လေယာဉ်တောင်ပံ',
    },
    eyebrow: {
      en: 'Personal Hand-Carry Courier',
      mm: 'ကိုယ်တိုင်သယ်ဆောင်ပို့ဆောင်သူ',
    },
    title: {
      en: 'Discreet hand-carry, delivered with care.',
      mm: 'လုံခြုံဆိတ်ငြိမ်စွာ၊ ဂရုတစိုက် ကိုယ်တိုင်သယ်ဆောင်ပေးသည်။',
    },
    intro: {
      en: 'Smooth, zero-distraction hand-carry between Thailand, Dubai and Myanmar — every trip ends with Mission Complete.',
      mm: 'ထိုင်းနိုင်ငံ၊ ဒူဘိုင်းနှင့် မြန်မာနိုင်ငံကြား ချောမွေ့ဆိတ်ငြိမ်စွာ ကိုယ်တိုင်သယ်ဆောင်ပေးပြီး ခရီးတိုင်း၏ အဆုံးသတ်မှာ Mission Complete ဖြစ်ပါသည်။',
    },
  },

  trustStats: [
    {
      id: 'dubai',
      location: { en: 'Dubai', mm: 'ဒူဘိုင်း' },
      value: { en: '7x', mm: '၇ ကြိမ်' },
      detail: { en: 'regular rounds', mm: 'ပုံမှန် ခရီးစဉ်များ' },
    },
    {
      id: 'thailand',
      location: { en: 'Thailand', mm: 'ထိုင်းနိုင်ငံ' },
      value: { en: '4–5x', mm: '၄–၅ ကြိမ်' },
      detail: { en: 'regular rounds', mm: 'ပုံမှန် ခရီးစဉ်များ' },
    },
  ],

  stories: [
    {
      id: 'thailand-myanmar',
      title: { en: 'Thailand ⇄ Myanmar', mm: 'ထိုင်းနိုင်ငံ ⇄ မြန်မာနိုင်ငံ' },
      speech: {
        en: 'Regular hand-carry rounds between Thailand and Myanmar — every item is collected, packed and handed over personally.',
        mm: 'ထိုင်းနိုင်ငံနှင့် မြန်မာနိုင်ငံကြား ပုံမှန် ကိုယ်တိုင်သယ်ဆောင်ပေးသည့် ခရီးစဉ်များ — ပစ္စည်းတိုင်းကို ကိုယ်တိုင်လက်ခံ၊ ထုပ်ပိုးပြီး လွှဲပြောင်းပေးအပ်ပါသည်။',
      },
      image: PHOTOS.thailandTemple,
      imageAlt: {
        en: 'Golden temple in Thailand under a bright blue sky',
        mm: 'ထိုင်းနိုင်ငံရှိ ရွှေရောင်ဘုရားကျောင်းနှင့် နေရောင်တောက်ပနေသော ကောင်းကင်',
      },
    },
    {
      id: 'dubai-myanmar',
      title: { en: 'Dubai ⇄ Myanmar', mm: 'ဒူဘိုင်း ⇄ မြန်မာနိုင်ငံ' },
      speech: {
        en: 'Regular Dubai rounds with discreet, zero-distraction handling from pickup to final handover.',
        mm: 'ဒူဘိုင်းမှ ပုံမှန်ခရီးစဉ်များဖြင့် လက်ခံရယူသည့်အချိန်မှ နောက်ဆုံးလွှဲပြောင်းပေးအပ်သည်အထိ လုံခြုံဆိတ်ငြိမ်စွာ ကိုင်တွယ်ပေးပါသည်။',
      },
      image: PHOTOS.dubai,
      imageAlt: {
        en: 'Dubai skyline at sunset',
        mm: 'နေဝင်ချိန် ဒူဘိုင်းမြို့ မိုးထိမျှော်စင်များ',
      },
    },
    {
      id: 'packing-handover',
      title: { en: 'Careful Packing & Handover', mm: 'ဂရုတစိုက် ထုပ်ပိုးခြင်းနှင့် လွှဲပြောင်းခြင်း' },
      speech: {
        en: 'Small, personal loads only. Each parcel is checked, packed and tracked until it reaches the right hands.',
        mm: 'ပမာဏနည်းသော ကိုယ်ပိုင်ပစ္စည်းများကိုသာ သယ်ဆောင်ပြီး ပစ္စည်းတိုင်းကို စစ်ဆေး၊ ထုပ်ပိုးကာ လက်ခံသူထံ ရောက်သည်အထိ ခြေရာခံပေးပါသည်။',
      },
      image: PHOTOS.packing,
      imageAlt: {
        en: 'Travel map, notebook, camera and backpack laid out for packing',
        mm: 'ခရီးအတွက် ပြင်ဆင်ထားသော မြေပုံ၊ မှတ်စုစာအုပ်၊ ကင်မရာနှင့် ကျောပိုးအိတ်',
      },
    },
    {
      id: 'mission-complete',
      title: { en: 'Mission Complete', mm: 'Mission Complete' },
      speech: {
        en: 'Safe arrival, confirmed handover, and a quiet message to close the loop. That is every trip’s finish line.',
        mm: 'ဘေးကင်းစွာ ရောက်ရှိပြီး လွှဲပြောင်းပေးအပ်မှု အတည်ပြုပြီးနောက် အေးဆေးစွာ အကြောင်းပြန်ပို့ပေးပါသည်။ ဒါသည် ခရီးတိုင်း၏ အဆုံးသတ်မျဉ်းဖြစ်ပါသည်။',
      },
      image: PHOTOS.airport,
      imageAlt: {
        en: 'Traveler relaxing at an airport gate with luggage',
        mm: 'လေဆိပ်တွင် ခရီးဆောင်အိတ်နှင့် အနားယူနေသော ခရီးသည်',
      },
    },
  ],

  contact: {
    portrait: PHOTOS.portrait,
    portraitAlt: {
      en: 'Portrait placeholder of the courier',
      mm: 'ပို့ဆောင်ရေးဝန်ထမ်း၏ ပုံတူ နေရာလွတ်ပုံ',
    },
    heading: {
      en: 'Let’s talk directly.',
      mm: 'တိုက်ရိုက် ဆက်သွယ်နိုင်ပါသည်။',
    },
    note: {
      en: 'For direct inquiries, availability on upcoming rounds and discreet handling — send a message anytime.',
      mm: 'တိုက်ရိုက်စုံစမ်းမေးမြန်းလိုခြင်း၊ လာမည့်ခရီးစဉ်များ၏ အချိန်ဇယားနှင့် လုံခြုံဆိတ်ငြိမ်စွာ ကိုင်တွယ်ပေးမှုအတွက် အချိန်မရွေး မက်ဆေ့ချ် ပို့နိုင်ပါသည်။',
    },
    locationNote: {
      en: 'Bangkok & Yangon • Dubai rounds every few weeks',
      mm: 'ဘန်ကောက်နှင့် ရန်ကုန် • ဒူဘိုင်းခရီးစဉ်များ ပုံမှန်ပြေးဆွဲပါသည်',
    },
    channels: [
      {
        id: 'telegram',
        label: { en: 'Telegram', mm: 'Telegram' },
        value: '@your_telegram',
        href: PLACEHOLDER_LINKS.telegram,
        icon: 'telegram',
        primary: true,
        external: true,
      },
      {
        id: 'viber-phone',
        label: { en: 'Viber / Phone', mm: 'Viber / ဖုန်း' },
        value: '+66 00 000 0000',
        href: PLACEHOLDER_LINKS.phone,
        icon: 'phone',
      },
      {
        id: 'facebook',
        label: { en: 'Facebook / Messenger', mm: 'Facebook / Messenger' },
        value: 'facebook.com/yourpage',
        href: PLACEHOLDER_LINKS.facebook,
        icon: 'facebook',
        external: true,
      },
    ],
  },

  socials: [
    {
      id: 'telegram',
      label: 'Telegram',
      href: PLACEHOLDER_LINKS.telegram,
      icon: 'telegram',
    },
    {
      id: 'viber',
      label: 'Viber',
      href: PLACEHOLDER_LINKS.viber,
      icon: 'viber',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: PLACEHOLDER_LINKS.facebook,
      icon: 'facebook',
    },
  ],

  /* Milestone 1 placeholder copy — full page content arrives in the next milestone. */
  pages: {
    home: {
      title: { en: 'Home', mm: 'ပင်မစာမျက်နှာ' },
      note: {
        en: 'Milestone 1 placeholder — the full hero headline, intro, trust badges and call-to-action buttons are coming in the next milestone.',
        mm: 'ပထမအဆင့် နေရာလွတ်သာ ဖြစ်ပါသည် — ခေါင်းစဉ်၊ မိတ်ဆက်စာသား၊ ယုံကြည်မှုအချက်အလက်များနှင့် ဆက်သွယ်ရန်ခလုတ်များကို နောက်အဆင့်တွင် ထည့်သွင်းပါမည်။',
      },
    },
    services: {
      title: { en: 'Services & Photo Stories', mm: 'ဝန်ဆောင်မှုများနှင့် ခရီးမှတ်တမ်းပုံများ' },
      note: {
        en: 'Milestone 1 placeholder — alternating speech-and-photo story rows with gentle scroll animations are coming in the next milestone.',
        mm: 'ပထမအဆင့် နေရာလွတ်သာ ဖြစ်ပါသည် — စာသားနှင့် ဓာတ်ပုံတွဲထားသော ဇာတ်လမ်းတန်းများနှင့် ချောမွေ့သော scroll animation များကို နောက်အဆင့်တွင် ထည့်သွင်းပါမည်။',
      },
    },
    contact: {
      title: { en: 'Contact', mm: 'ဆက်သွယ်ရန်' },
      note: {
        en: 'Milestone 1 placeholder — the portrait card, bilingual intro and direct contact buttons are coming in the next milestone.',
        mm: 'ပထမအဆင့် နေရာလွတ်သာ ဖြစ်ပါသည် — ပုံတူကတ်၊ နှစ်ဘာသာ မိတ်ဆက်စာသားနှင့် တိုက်ရိုက်ဆက်သွယ်ရန်ခလုတ်များကို နောက်အဆင့်တွင် ထည့်သွင်းပါမည်။',
      },
    },
  },
}
