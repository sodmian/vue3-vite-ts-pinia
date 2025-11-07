<script setup lang="ts">
  import { computed, watch } from 'vue'
  import { Timer, useCountdownTimer } from '@/shared'
  import { useAuthStore } from '../model'
  import SendCodeButton from './SendCodeButton.vue'

  const emit = defineEmits<{
    (e: 'codeSent'): void
  }>()

  const authStore = useAuthStore()

  const { time, isRunning, start, stop } = useCountdownTimer()

  const mask = computed(() => {
    const codeLength = authStore.session?.code_format?.length

    return '#'.repeat(codeLength ?? 0)
  })

  const status = computed(() => {
    if (authStore.error.verificationCodeInvalid) return 'error'

    return null
  })

  const handleCodeChange = (e: InputEvent) => {
    const target = e.target as HTMLInputElement

    authStore.setCode(target.value)

    if (authStore.error.verificationCodeInvalid) {
      authStore.setError('verificationCodeInvalid', false)
    }
  }

  const handleCodeSent = () => {
    if (authStore.getSelectedChannel) {
      start(authStore.getSelectedChannel.timeout)

      emit('codeSent')
    }
  }

  watch(() => authStore.channelType, stop)
</script>

<template>
  <div class="code-input">
    <a-input
      v-mask="{ mask }"
      size="large"
      :placeholder="$t('inputCode')"
      :status="status"
      :value="authStore.code"
      @change="handleCodeChange"
    >
      <template #suffix>
        <Timer v-if="isRunning" class="code-input__timer" :seconds="time" />
        <SendCodeButton v-else @code-sent="handleCodeSent" />
      </template>
    </a-input>
    <a-typography-text
      v-show="authStore.error.verificationCodeInvalid"
      class="code-input__error"
      type="danger"
    >
      {{ $t('codeIncorrect') }}
    </a-typography-text>
  </div>
</template>

<style lang="scss">
  .code-input {
    &__timer {
      padding: 4px 0;
    }

    &__error {
      margin: 4px 0 0 12px;
      display: inline-block;
    }
  }
</style>
