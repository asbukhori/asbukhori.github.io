export const LOCALE_STORAGE_KEY = 'site_lang_v1'
export const SUPPORTED_LOCALES = ['id', 'en']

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

export function getQuickFallbackLocale() {
  const stored = getStoredLocale()
  if (stored) return stored
  if (typeof navigator !== 'undefined' && typeof navigator.language === 'string') {
    if (navigator.language.toLowerCase().startsWith('id')) return 'id'
  }
  return 'en'
}

export async function detectCountryLocale({ timeoutMs = 1800 } = {}) {
  const stored = getStoredLocale()
  if (stored) {
    applyDocumentLang(stored)
    return stored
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
    const detected = String(data?.country || '').toUpperCase() === 'ID' ? 'id' : 'en'
    // Respect manual choice if user clicked while request was in flight
    const manualNow = getStoredLocale()
    const finalLang = manualNow || detected
    applyDocumentLang(finalLang)
    return finalLang
  } catch {
    const fallback = getQuickFallbackLocale()
    applyDocumentLang(fallback)
    return fallback
  } finally {
    if (timer) clearTimeout(timer)
  }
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
