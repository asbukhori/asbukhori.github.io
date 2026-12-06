export const LOCALE_STORAGE_KEY = 'site_lang_v1'
export const COUNTRY_SESSION_KEY = 'visitor_country_v1'
export const SUPPORTED_LOCALES = ['id', 'en']

const INDONESIAN_TIMEZONES = new Set([
  'Asia/Jakarta',
  'Asia/Pontianak',
  'Asia/Makassar',
  'Asia/Ujung_Pandang',
  'Asia/Jayapura'
])

export function normalizeLocale(val) {
  return val === 'id' ? 'id' : 'en'
}

export function getStoredLocale() {
  try {
    const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    return raw === 'id' || raw === 'en' ? raw : null
  } catch {
    return null
  }
}

export function setStoredLocale(lang) {
  const normalized = normalizeLocale(lang)
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, normalized)
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
  applyDocumentLang(normalized)
  return normalized
}

export function applyDocumentLang(lang) {
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.lang = normalizeLocale(lang)
  }
}

function getCachedCountry() {
  try {
    const raw = window.sessionStorage.getItem(COUNTRY_SESSION_KEY)
    return typeof raw === 'string' && /^[A-Z]{2}$/.test(raw) ? raw : null
  } catch {
    return null
  }
}

function setCachedCountry(code) {
  if (typeof code !== 'string' || !/^[A-Z]{2}$/.test(code)) return
  try {
    window.sessionStorage.setItem(COUNTRY_SESSION_KEY, code)
  } catch {
    // Ignore storage errors
  }
}

export function getQuickCountryFallback() {
  const cached = getCachedCountry()
  if (cached) return cached

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (tz && INDONESIAN_TIMEZONES.has(tz)) return 'ID'
  } catch {
    // Ignore Intl errors
  }

  if (typeof navigator !== 'undefined' && typeof navigator.language === 'string') {
    if (navigator.language.toLowerCase().startsWith('id')) return 'ID'
  }

  return 'INTL'
}

export function getQuickFallbackLocale() {
  const stored = getStoredLocale()
  if (stored) return stored
  return getQuickCountryFallback() === 'ID' ? 'id' : 'en'
}

export async function detectVisitorProfile({ timeoutMs = 1800 } = {}) {
  const stored = getStoredLocale()
  const cachedCountry = getCachedCountry()
  if (cachedCountry) {
    const finalLang = stored || (cachedCountry === 'ID' ? 'id' : 'en')
    applyDocumentLang(finalLang)
    return { country: cachedCountry, lang: finalLang }
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null

  try {
    const res = await fetch('https://api.country.is/', {
      signal: controller?.signal,
      headers: { Accept: 'application/json' }
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    const code = String(data?.country || '').toUpperCase()
    const country = /^[A-Z]{2}$/.test(code) ? code : getQuickCountryFallback()
    if (/^[A-Z]{2}$/.test(code)) {
      setCachedCountry(code)
    }

    const manualNow = getStoredLocale()
    const finalLang = manualNow || (country === 'ID' ? 'id' : 'en')
    applyDocumentLang(finalLang)
    return { country, lang: finalLang }
  } catch {
    const fallbackCountry = getQuickCountryFallback()
    const manualNow = getStoredLocale()
    const finalLang = manualNow || (fallbackCountry === 'ID' ? 'id' : 'en')
    applyDocumentLang(finalLang)
    return { country: fallbackCountry, lang: finalLang }
  } finally {
    if (timer) clearTimeout(timer)
  }
}

export async function detectCountryLocale(options = {}) {
  const profile = await detectVisitorProfile(options)
  return profile.lang
}

export function pickText(value, lang = 'en') {
  if (value == null) return ''
  if (typeof value === 'object' && !Array.isArray(value)) {
    return value[lang] ?? value.en ?? value.id ?? ''
  }
  return String(value)
}

let uidCounter = 0

export function getFlagSvg(lang, sizeClass = 'w-5 h-3.5') {
  uidCounter += 1
  if (lang === 'id') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 20" class="${sizeClass} shrink-0 rounded-[2px] ring-1 ring-white/25" aria-hidden="true">
      <rect width="28" height="10" fill="#CE1126"/>
      <rect y="10" width="28" height="10" fill="#FFFFFF"/>
    </svg>`
  }

  const leftClip = `flag-us-${uidCounter}`
  const rightClip = `flag-uk-${uidCounter}`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 20" class="${sizeClass} shrink-0 rounded-[2px] ring-1 ring-white/25" aria-hidden="true">
    <defs>
      <clipPath id="${leftClip}">
        <polygon points="0,0 18.5,0 9.5,20 0,20"/>
      </clipPath>
      <clipPath id="${rightClip}">
        <polygon points="18.5,0 28,0 28,20 9.5,20"/>
      </clipPath>
    </defs>
    <!-- Left diagonal: US Stars & Stripes -->
    <g clip-path="url(#${leftClip})">
      <rect width="28" height="20" fill="#FFFFFF"/>
      <rect y="0" width="28" height="2.8" fill="#B22234"/>
      <rect y="5.6" width="28" height="2.8" fill="#B22234"/>
      <rect y="11.2" width="28" height="2.8" fill="#B22234"/>
      <rect y="16.8" width="28" height="3.2" fill="#B22234"/>
      <rect width="12.5" height="11.2" fill="#3C3B6E"/>
      <circle cx="2.5" cy="2.5" r="0.85" fill="#FFFFFF"/>
      <circle cx="6.2" cy="2.5" r="0.85" fill="#FFFFFF"/>
      <circle cx="9.9" cy="2.5" r="0.85" fill="#FFFFFF"/>
      <circle cx="4.3" cy="5.5" r="0.85" fill="#FFFFFF"/>
      <circle cx="8.1" cy="5.5" r="0.85" fill="#FFFFFF"/>
      <circle cx="2.5" cy="8.5" r="0.85" fill="#FFFFFF"/>
      <circle cx="6.2" cy="8.5" r="0.85" fill="#FFFFFF"/>
      <circle cx="9.9" cy="8.5" r="0.85" fill="#FFFFFF"/>
    </g>
    <!-- Right diagonal: UK Union Jack -->
    <g clip-path="url(#${rightClip})">
      <rect width="28" height="20" fill="#012169"/>
      <path d="M9,0 L28,19 M28,0 L9,19" stroke="#FFFFFF" stroke-width="3.6"/>
      <path d="M9,0 L28,19 M28,0 L9,19" stroke="#C8102E" stroke-width="1.8"/>
      <path d="M19.5,0 V20 M8,10 H28" stroke="#FFFFFF" stroke-width="5"/>
      <path d="M19.5,0 V20 M8,10 H28" stroke="#C8102E" stroke-width="2.8"/>
    </g>
    <line x1="18.5" y1="0" x2="9.5" y2="20" stroke="#E2E8F0" stroke-width="0.9" stroke-opacity="0.7"/>
  </svg>`
}
