<script setup lang="ts">
  import { useI18n } from 'vue-i18n'
  import { message } from 'ant-design-vue'
  import { useIsLoading } from '@/shared'
  import { useSessionStore } from '@/entities/session'
  import {
    BadRequestError,
    MessageWrongCodeError,
    SessionExpiredError,
  } from '../api'
  import { useAuthStore } from '../model'

  const { t } = useI18n()

  const authStore = useAuthStore()
  const sessionStore = useSessionStore()

  const { isLoading, runWithLoading } = useIsLoading()

  const handleCheckCode = () => {
    runWithLoading(async () => {
      try {
        await authStore.checkCode()

        if (sessionStore.accessToken) {
          const msg = `API Key: ${sessionStore.accessToken}`

          message.info(msg)
          console.log(msg)

          authStore.$reset()
        } else {
          message.error(t('unexpectedError'))
        }
      } catch (error) {
        if (error instanceof Error) {
          if (error instanceof SessionExpiredError) {
            authStore.setStep('phoneInput')
          }

          if (
            error instanceof BadRequestError ||
            error instanceof MessageWrongCodeError
          ) {
            authStore.setError('verificationCodeInvalid', true)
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
    type="primary"
    size="large"
    block
    :loading="isLoading"
    @click="handleCheckCode"
  >
    {{ $t('continue') }}
  </a-button>
</template>
