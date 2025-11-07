<script setup lang="ts">
  import { shallowRef, watchEffect } from 'vue'
  import { LocaleSwitcherDropdown } from '@/features/locale-switch'
  import { useAuthStore } from '@/features/phone-auth'
  import CodeInputForm from './CodeInputForm.vue'
  import PhoneInputForm from './PhoneInputForm.vue'

  const authStore = useAuthStore()

  const PhoneAuthFormComponent = shallowRef()

  watchEffect(() => {
    switch (authStore.step) {
      case 'phoneInput':
        PhoneAuthFormComponent.value = PhoneInputForm
        break
      case 'codeInput':
        PhoneAuthFormComponent.value = CodeInputForm
        break
    }
  })
</script>

<template>
  <div class="phone-auth-form">
    <i class="logo" />
    <Transition name="slide" mode="out-in">
      <component :is="PhoneAuthFormComponent" />
    </Transition>
    <a-row class="phone-auth-form__footer">
      <a-col :sm="4" :span="24">
        <LocaleSwitcherDropdown />
      </a-col>
      <a-col :sm="20" :span="24">
        <a-space class="phone-auth-form__links" :size="20">
          <router-link :to="{ name: null }">
            {{ $t('conditions') }}
          </router-link>
          <router-link :to="{ name: null }">
            {{ $t('confidentiality') }}
          </router-link>
        </a-space>
      </a-col>
    </a-row>
  </div>
</template>

<style scoped lang="scss">
  .phone-auth-form {
    &__footer {
      margin-top: 60px;
      font-size: 12px;
    }

    &__links {
      width: 100%;
      justify-content: flex-end;
    }
  }
</style>
