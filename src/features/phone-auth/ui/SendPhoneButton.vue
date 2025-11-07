<script setup lang="ts">
  import { message } from 'ant-design-vue'
  import { useIsLoading } from '@/shared'
  import { useAuthStore } from '../model'

  const authStore = useAuthStore()

  const { isLoading, runWithLoading } = useIsLoading()

  const handleSendPhone = () => {
    runWithLoading(async () => {
      try {
        await authStore.createSession()

        authStore.setStep('codeInput')
      } catch (error) {
        if (error instanceof Error && error.message) {
          message.error(error.message)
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
    @click="handleSendPhone"
  >
    {{ $t('continue') }}
  </a-button>
</template>
