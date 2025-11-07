<script setup lang="ts">
  import { useAuthStore } from '../model'

  const authStore = useAuthStore()
</script>

<template>
  <a-button
    :href="authStore.getSelectedChannel?.link"
    target="_blank"
    size="large"
    type="primary"
    block
  >
    {{ $t('botLogin') }}
  </a-button>
</template>
