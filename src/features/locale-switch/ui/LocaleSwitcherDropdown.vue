<script setup lang="ts">
  import { ref } from 'vue'
  import { CaretDownOutlined } from '@ant-design/icons-vue'
  import { useLocaleStore } from '../model'

  const localStore = useLocaleStore()

  const open = ref(false)

  const toggleLocaleMenuDropdown = () => {
    open.value = !open.value
  }

  const handleChangeLocale = (locale: string) => {
    localStore.setLocale(locale)
    toggleLocaleMenuDropdown()
  }
</script>

<template>
  <a-dropdown v-model:open="open">
    <a @click.prevent>
      {{ localStore.getLocaleDescription(localStore.locale) }}
      <CaretDownOutlined />
    </a>
    <template #overlay>
      <a-menu>
        <a-menu-item
          v-for="locale in localStore.supportedLocales"
          :key="locale"
          @click="handleChangeLocale(locale)"
        >
          {{ localStore.getLocaleDescription(locale) }}
        </a-menu-item>
      </a-menu>
    </template>
  </a-dropdown>
</template>
