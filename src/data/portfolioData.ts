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

/** Home hero supporting copy and direct CTA labels. */
export interface HomeContent {
  trustLabel: LocalizedText
  missionLabel: LocalizedText
  secondaryCta: { label: LocalizedText; to: string }
  contactCta: { label: LocalizedText; to: string }
}

/** Closing call-to-action band on the Services page. */
export interface ServicesPageContent {
  outroTitle: LocalizedText
  outroNote: LocalizedText
  contactLabel: LocalizedText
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
  home: HomeContent
  stories: ServiceStory[]
  servicesPage: ServicesPageContent
  contact: {
    portrait: string
    portraitAlt: LocalizedText
    heading: LocalizedText
    note: LocalizedText
    channelsTitle: LocalizedText
    availability: LocalizedText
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

  home: {
    trustLabel: {
      en: 'Regular rounds, built on trust',
      mm: 'ယုံကြည်မှုဖြင့် တည်ဆောက်ထားသော ပုံမှန်ခရီးစဉ်များ',
    },
    missionLabel: {
      en: 'Mission Complete',
      mm: 'Mission Complete',
    },
    secondaryCta: {
      label: { en: 'Explore services', mm: 'ဝန်ဆောင်မှုများ ကြည့်ရန်' },
      to: '/services',
    },
    contactCta: {
      label: { en: 'Contact directly', mm: 'တိုက်ရိုက် ဆက်သွယ်ရန်' },
      to: '/contact',
    },
  },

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
      id: 'direct-handling',
      title: { en: 'Direct Personal Handling', mm: 'ကိုယ်တိုင်တိုက်ရိုက် ကိုင်တွယ်ပေးမှု' },
      speech: {
        en: 'Small, personal loads only. Every parcel is collected, checked, packed and carried by hand — never passed to a third party.',
        mm: 'ပမာဏနည်းသော ကိုယ်ပိုင်ပစ္စည်းများကိုသာ လက်ခံပြီး ပစ္စည်းတိုင်းကို ကိုယ်တိုင်လက်ခံ၊ စစ်ဆေး၊ ထုပ်ပိုးကာ ကိုယ်တိုင်သယ်ဆောင်ပါသည်။ အခြားသူထံ လွှဲပြောင်းမပေးပါ။',
      },
      image: PHOTOS.packing,
      imageAlt: {
        en: 'Travel map, notebook, camera and backpack laid out for packing',
        mm: 'ခရီးအတွက် ပြင်ဆင်ထားသော မြေပုံ၊ မှတ်စုစာအုပ်၊ ကင်မရာနှင့် ကျောပိုးအိတ်',
      },
    },
    {
      id: 'safe-delivery',
      title: { en: 'Safe Delivery', mm: 'ဘေးကင်းစွာ ပို့ဆောင်ပေးမှု' },
      speech: {
        en: 'Safe arrival, a confirmed handover in the right hands, and a quiet message to close the loop — Mission Complete.',
        mm: 'ဘေးကင်းစွာ ရောက်ရှိပြီး လက်ခံသူထံ လွှဲပြောင်းပေးအပ်မှု အတည်ပြုပြီးနောက် အေးဆေးစွာ အကြောင်းပြန်ပို့ပါသည် — Mission Complete ဖြစ်ပါသည်။',
      },
      image: PHOTOS.airport,
      imageAlt: {
        en: 'Traveler relaxing at an airport gate with luggage',
        mm: 'လေဆိပ်တွင် ခရီးဆောင်အိတ်နှင့် အနားယူနေသော ခရီးသည်',
      },
    },
  ],

  servicesPage: {
    outroTitle: {
      en: 'Ready when you are.',
      mm: 'အဆင်သင့်ရှိသည့်အခါ ဆက်သွယ်ပါ။',
    },
    outroNote: {
      en: 'Tell me what you need to send and when — I’ll confirm the next available round and handle the rest personally.',
      mm: 'ပို့ဆောင်လိုသည့်အရာနှင့် အချိန်ကို ပြောပြပါ — လာမည့်အကောင်းဆုံးခရီးစဉ်ကို အတည်ပြုပြီး ကျန်သည်များကို ကိုယ်တိုင်ကိုင်တွယ်ပေးပါမည်။',
    },
    contactLabel: {
      en: 'Contact directly',
      mm: 'တိုက်ရိုက် ဆက်သွယ်ရန်',
    },
  },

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
    channelsTitle: {
      en: 'Direct channels',
      mm: 'တိုက်ရိုက် ဆက်သွယ်ရန် လမ်းကြောင်းများ',
    },
    availability: {
      en: 'Available for upcoming rounds — usually replies within a few hours.',
      mm: 'လာမည့်ခရီးစဉ်များအတွက် ရနိုင်ပါသည် — များသောအားဖြင့် နာရီအနည်းငယ်အတွင်း ပြန်ကြားပါသည်။',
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

  /* Page-level bilingual copy used by the real page layouts. */
  pages: {
    home: {
      title: { en: 'Home', mm: 'ပင်မစာမျက်နှာ' },
      note: {
        en: 'Discreet, smooth and zero-distraction — every hand-carry is handled personally from pickup to Mission Complete.',
        mm: 'လုံခြုံဆိတ်ငြိမ်၊ ချောမွေ့ပြီး အာရုံမပျက်စေဘဲ — လက်ခံရယူသည့်အချိန်မှ Mission Complete အထိ ကိုယ်တိုင်ကိုင်တွယ်ပေးပါသည်။',
      },
    },
    services: {
      title: { en: 'Services & Photo Stories', mm: 'ဝန်ဆောင်မှုများနှင့် ခရီးမှတ်တမ်းပုံများ' },
      note: {
        en: 'Four honest ways I show up for every hand-carry — from the first pickup message to a confirmed, safe handover.',
        mm: 'ပထမဆုံး လက်ခံရယူသည့် မက်ဆေ့ချ်မှ အတည်ပြုဘေးကင်းစွာ လွှဲပြောင်းပေးအပ်သည်အထိ — ကိုယ်တိုင်သယ်ဆောင်မှုတိုင်းအတွက် ရိုးသားသည့် နည်းလမ်းလေးရပ်။',
      },
    },
    contact: {
      title: { en: 'Contact', mm: 'ဆက်သွယ်ရန်' },
      note: {
        en: 'For direct inquiries, availability on upcoming rounds and discreet handling — send a message anytime.',
        mm: 'တိုက်ရိုက်စုံစမ်းမေးမြန်းလိုခြင်း၊ လာမည့်ခရီးစဉ်များ၏ အချိန်ဇယားနှင့် လုံခြုံဆိတ်ငြိမ်စွာ ကိုင်တွယ်ပေးမှုအတွက် အချိန်မရွေး မက်ဆေ့ချ် ပို့နိုင်ပါသည်။',
      },
    },
  },
}
