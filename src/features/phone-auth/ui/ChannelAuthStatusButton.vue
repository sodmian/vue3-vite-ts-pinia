<script setup lang="ts">
  import { useI18n } from 'vue-i18n'
  import { message } from 'ant-design-vue'
  import { useIsLoading } from '@/shared'
  import { SessionExpiredError } from '../api'
  import { useAuthStore } from '../model'

  const { t } = useI18n()

  const authStore = useAuthStore()

  const { isLoading, runWithLoading } = useIsLoading()

  const checkChannelStatus = () => {
    runWithLoading(async () => {
      try {
        await authStore.createSession()

        if (authStore.getSelectedChannel?.is_active) {
          authStore.setStep('codeInput')

          message.success(t('botLoginSuccess'))
        } else {
          message.error(t('botLoginPending'))
        }
      } catch (error) {
        if (error instanceof Error) {
          if (error instanceof SessionExpiredError) {
            authStore.setStep('phoneInput')
          }

          if (error.message) {
            message.error(error.message)
          }
        }
      }
    })
  }
</script>

<template>
  <a-button
    type="link"
    size="large"
    :loading="isLoading"
    @click="checkChannelStatus"
  >
    {{ $t('checkStatus') }}
  </a-button>
</template>
