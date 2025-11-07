<script setup lang="ts">
  import {
    CountryPicker,
    PhoneInput,
    SendPhoneButton,
  } from '@/features/phone-auth'
</script>

<template>
  <a-space class="phone-input-form" direction="vertical" :size="28">
    <div class="phone-input-form__title">
      <a-typography-title :level="2">
        {{ $t('inputPhoneNumber') }}
      </a-typography-title>
      <a-typography-paragraph type="secondary">
        {{ $t('toLoginOrRegister') }}
      </a-typography-paragraph>
    </div>
    <CountryPicker />
    <PhoneInput />
    <a-flex
      class="phone-input-form__buttons-block"
      justify="space-between"
      gap="small"
    >
      <SendPhoneButton />
    </a-flex>
  </a-space>
</template>

<style scoped lang="scss">
  .phone-input-form {
    width: 100%;

    &__title {
      text-align: center;
    }

    &__buttons-block {
      margin-top: 14px;
    }
  }
</style>
