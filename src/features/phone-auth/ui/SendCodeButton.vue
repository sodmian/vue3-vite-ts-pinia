<script setup lang="ts">
  import { message } from 'ant-design-vue'
  import { useIsLoading } from '@/shared'
  import { SessionExpiredError, UserNotAuthorizedError } from '../api'
  import { useAuthStore } from '../model'

  const emit = defineEmits<{
    (e: 'codeSent'): void
  }>()

  const authStore = useAuthStore()

  const { isLoading, runWithLoading } = useIsLoading()

  const handleSendCode = () => {
    runWithLoading(async () => {
      try {
        await authStore.sendCode()

        emit('codeSent')
      } catch (error) {
        if (error instanceof Error) {
          if (error instanceof SessionExpiredError) {
            authStore.setStep('phoneInput')
          }

          if (error instanceof UserNotAuthorizedError) {
            authStore.setStep('authInChannel')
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
    class="send-code-button"
    type="link"
    block
    :disabled="!authStore.getSelectedChannel"
    :loading="isLoading"
    @click="handleSendCode"
  >
    {{ $t('send') }}
  </a-button>
</template>

<style lang="scss">
  .send-code-button {
    color: #007aff;
  }
</style>
