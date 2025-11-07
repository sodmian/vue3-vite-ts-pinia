<script setup lang="ts">
  import { computed } from 'vue'
  import { useCountryStore } from '@/entities/country'
  import { useAuthStore } from '../model'

  const countryStore = useCountryStore()
  const authStore = useAuthStore()

  const mask = computed(() => {
    return countryStore.getPhoneMaskByCode(authStore.countryCode ?? '')
  })

  const status = computed(() => {
    if (authStore.error.phoneNumberFormatInvalid) return 'error'

    return null
  })

  const handlePhoneChange = (e: InputEvent) => {
    const target = e.target as HTMLInputElement

    authStore.setPhone(target.value)

    if (authStore.error.phoneNumberFormatInvalid) {
      authStore.setError('phoneNumberFormatInvalid', false)
    }
  }
</script>

<template>
  <div class="phone-input">
    <a-input
      v-mask="{ mask }"
      size="large"
      :placeholder="$t('phoneNumber')"
      :status="status"
      :value="authStore.phone"
      @change="handlePhoneChange"
    />
    <a-typography-text
      v-show="authStore.error.phoneNumberFormatInvalid"
      class="phone-input__error"
      type="danger"
    >
      {{ $t('invalidNumberFormat') }}
    </a-typography-text>
  </div>
</template>

<style lang="scss">
  .phone-input {
    &__error {
      margin: 4px 0 0 12px;
      display: inline-block;
    }
  }
</style>
