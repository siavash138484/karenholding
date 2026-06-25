import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import fa from './locales/fa.json'
import en from './locales/en.json'

const STORAGE_KEY = 'karen-lang'

export const SUPPORTED_LANGUAGES = ['fa', 'en']
export const DEFAULT_LANGUAGE = 'fa'

function getStoredLanguage() {
  const stored = localStorage.getItem(STORAGE_KEY)
  return SUPPORTED_LANGUAGES.includes(stored) ? stored : DEFAULT_LANGUAGE
}

export function applyDocumentLanguage(lang) {
  const isRtl = lang === 'fa'
  document.documentElement.lang = lang
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  document.body.dataset.lang = lang
}

const initialLanguage = getStoredLanguage()
applyDocumentLanguage(initialLanguage)

i18n.use(initReactI18next).init({
  resources: {
    fa: { translation: fa },
    en: { translation: en },
  },
  lng: initialLanguage,
  fallbackLng: DEFAULT_LANGUAGE,
  interpolation: {
    escapeValue: false,
  },
})

export { STORAGE_KEY }
export default i18n
