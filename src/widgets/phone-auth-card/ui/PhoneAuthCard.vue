<script setup lang="ts">
  import { shallowRef, watchEffect } from 'vue'
  import { useAuthStore } from '@/features/phone-auth'
  import ChannelLogin from './ChannelLogin.vue'
  import PhoneAuthForm from './PhoneAuthForm.vue'

  const authStore = useAuthStore()

  const PhoneAuthComponent = shallowRef()

  watchEffect(() => {
    switch (authStore.step) {
      case 'phoneInput':
      case 'codeInput':
        PhoneAuthComponent.value = PhoneAuthForm
        break
      case 'authInChannel':
        PhoneAuthComponent.value = ChannelLogin
        break
    }
  })
</script>

<template>
  <a-card class="phone-auth-card">
    <Transition name="slide" mode="out-in">
      <component :is="PhoneAuthComponent" />
    </Transition>
  </a-card>
</template>

<style scoped lang="scss">
  .phone-auth-card {
    width: 100%;
    max-width: 500px;
    margin: 0 auto;
  }
</style>
