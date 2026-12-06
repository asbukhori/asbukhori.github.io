import { ref } from 'vue'
import {
  applyDocumentLang,
  detectCountryLocale,
  getQuickFallbackLocale,
  pickText,
  setStoredLocale
} from '../utils/locale'

const lang = ref(getQuickFallbackLocale())
applyDocumentLang(lang.value)

let detectionStarted = false

export function initLocale() {
  if (detectionStarted) return
  detectionStarted = true
  detectCountryLocale().then((resolved) => {
    lang.value = resolved
  })
}

export function useLocale() {
  initLocale()

  function setLang(nextLang) {
    lang.value = setStoredLocale(nextLang)
  }

  function t(val) {
    return pickText(val, lang.value)
  }

  return {
    lang,
    setLang,
    t
  }
}
