import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import { createPinia } from 'pinia'
import Antd from 'ant-design-vue'
import { vMaska } from 'maska/vue'
import { messages } from '@/app/locale'
import router from '@/app/router'
import App from '@/App.vue'

const defaultLocale = import.meta.env.VITE_APP_DEFAULT_LOCALE

const i18n = createI18n({
  locale: defaultLocale,
  messages: messages,
})

const app = createApp(App)

app.directive('mask', vMaska)

app.use(i18n)
app.use(createPinia())
app.use(Antd)
app.use(router)
app.mount('#app')

export { i18n }
