import { useI18n } from 'vue-i18n'
import { defineStore } from 'pinia'

export const useLocaleStore = defineStore('locale', () => {
  const i18n = useI18n()

  const supportedLocales =
    import.meta.env.VITE_APP_SUPPORTED_LOCALES.trim().split(',') || []

  const getLocaleDescription = (locale: string) => {
    return i18n.messages.value[locale]?.__description ?? locale
  }

  const setLocale = (locale: string) => {
    i18n.locale.value = locale
  }

  return {
    locale: i18n.locale,
    supportedLocales,
    getLocaleDescription,
    setLocale,
  }
})
