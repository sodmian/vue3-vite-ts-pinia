<script setup lang="ts">
  import { computed } from 'vue'

  const props = defineProps<{
    seconds: number
  }>()

  const timer = computed(() => {
    const m = String(Math.trunc(props.seconds / 60))
    const s = String(props.seconds % 60)

    return `${m.padStart(2, '0')}:${s.padStart(2, '0')}`
  })
</script>

<template>
  <a-typography-text type="secondary">
    {{ timer }}
  </a-typography-text>
</template>
