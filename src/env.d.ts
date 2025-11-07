interface ImportMetaEnv {
  VITE_APP_DEFAULT_LOCALE: string
  VITE_APP_SUPPORTED_LOCALES: string
  VITE_APP_TITLE: string
  VITE_PHONE_AUTH_API_URL: string
  VITE_PHONE_AUTH_API_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
