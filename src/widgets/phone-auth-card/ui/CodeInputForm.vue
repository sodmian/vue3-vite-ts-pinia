<script setup lang="ts">
  import { ref } from 'vue'
  import { ArrowLeftOutlined } from '@ant-design/icons-vue'
  import {
    ChannelPicker,
    CheckCodeButton,
    CodeInput,
    useAuthStore,
  } from '@/features/phone-auth'

  const authStore = useAuthStore()

  const sentToPhone = ref('')

  const handleCodeSent = () => {
    sentToPhone.value = `+${authStore.phoneDigits}`
  }

  const handleChangeAuthStep = () => {
    authStore.setStep('phoneInput')
  }
</script>

<template>
  <a-space class="code-input-form" direction="vertical" :size="28">
    <div class="code-input-form__title">
      <a-typography-title :level="2">
        {{ $t('enterCode') }}
      </a-typography-title>
      <a-typography-paragraph v-show="sentToPhone" type="secondary">
        {{ $t('sentToPhoneNumber', { phone: sentToPhone }) }}
      </a-typography-paragraph>
    </div>
    <ChannelPicker />
    <CodeInput @code-sent="handleCodeSent" />
    <a-flex
      class="code-input-form__buttons-block"
      justify="space-between"
      gap="small"
    >
      <a-button
        class="code-input-form__back-button"
        type="text"
        size="large"
        block
        @click="handleChangeAuthStep"
      >
        <ArrowLeftOutlined />
        {{ $t('back') }}
      </a-button>
      <CheckCodeButton />
    </a-flex>
  </a-space>
</template>

<style scoped lang="scss">
  .code-input-form {
    width: 100%;

    &__title {
      text-align: center;
    }

    &__buttons-block {
      margin-top: 14px;
    }

    &__back-button {
      color: #007aff;
    }
  }
</style>
